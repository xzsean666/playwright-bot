import { BaseScraper } from "./base_scraper";
import fs from "fs/promises";
import path from "path";
import TurndownService from "turndown";

export class NautilusTraderDocsCollector extends BaseScraper {
  private readonly OUTPUT_DIR = path.join(process.cwd(), "src/services/nautilus_docs");
  private turndownService: TurndownService;

  constructor(headless: boolean = true) {
    super(headless);
    this.turndownService = new TurndownService({
      headingStyle: "atx",
      codeBlockStyle: "fenced",
      emDelimiter: "_",
    });

    // 1. 增强型表格处理器
    this.turndownService.addRule("tables", {
      filter: ["table"],
      replacement: function (content, node) {
        const rows: string[] = [];
        const table = node as HTMLTableElement;
        
        const header_cells = table.querySelectorAll("th");
        if (header_cells.length > 0) {
          const header_text = Array.from(header_cells)
            .map(cell => cell.textContent?.trim() || "")
            .join(" | ");
          rows.push(`| ${header_text} |`);
          rows.push(`| ${Array.from(header_cells).map(() => "---").join(" | ")} |`);
        } else {
          const first_row_cells = table.querySelector("tr")?.querySelectorAll("td");
          if (first_row_cells && first_row_cells.length > 0) {
            const header_text = Array.from(first_row_cells)
              .map(cell => cell.textContent?.trim() || "")
              .join(" | ");
            rows.push(`| ${header_text} |`);
            rows.push(`| ${Array.from(first_row_cells).map(() => "---").join(" | ")} |`);
          }
        }

        const all_rows = Array.from(table.querySelectorAll("tr"));
        const data_rows = header_cells.length > 0 ? all_rows : all_rows.slice(1);
        
        data_rows.forEach(tr => {
          const cells = tr.querySelectorAll("td");
          if (cells.length > 0) {
            const row_text = Array.from(cells)
              .map(cell => cell.textContent?.trim().replace(/\n/g, " ") || "")
              .join(" | ");
            rows.push(`| ${row_text} |`);
          }
        });

        return "\n\n" + rows.join("\n") + "\n\n";
      }
    });

    // 2. 处理签名 (类/方法/属性) - 严格处理 dt, h3, h4
    this.turndownService.addRule("signatures", {
      filter: (node) => {
        const tag = node.tagName.toLowerCase();
        const el = node as HTMLElement;
        const text = el.textContent?.trim() || "";
        
        // 限制在常见的签名标签内
        if (!["dt", "h3", "h4"].includes(tag)) return false;

        // 特征 1: Sphinx 典型的 sig 类
        if (el.classList.contains("sig") || el.classList.contains("sig-object")) return true;
        
        // 特征 2: Docusaurus 典型的类/方法标题
        const is_explicit_sig = (tag === "h3" || tag === "h4") && (
          /^(class|method|property|async|static|classmethod|attribute)/i.test(text) ||
          text.includes(" _class_ ") ||
          el.id.includes("class-") ||
          el.id.includes("method-")
        );
        if (is_explicit_sig) return true;

        // 特征 3: 包含特定的签名内部结构
        if (el.querySelector(".sig-name") || el.querySelector(".sig-prename")) return true;

        return false;
      },
      replacement: function (content, node) {
        const tag = node.tagName.toLowerCase();
        // 清理文本：移除换行，统一空格，移除零宽空格
        let text = content.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
        text = text.replace(/[\u200B-\u200D\uFEFF]/g, ""); 

        // 统一类名前缀，增强美观
        const is_class = text.toLowerCase().includes("class ") || tag === "h3";
        const header = is_class ? "##" : "###";
        
        if (is_class) {
           text = text.replace(/^(_class_|class)\s+/i, "Class: ");
        }

        return `\n\n${header} ${text}\n\n`;
      }
    });

    // 3. 处理描述部分 (dd) - 保持正常文本
    this.turndownService.addRule("definitionDescription", {
      filter: ["dd"],
      replacement: function (content) {
        return `\n\n${content.trim()}\n\n`;
      }
    });

    // 4. 处理 Admonitions (警告、提示)
    this.turndownService.addRule("admonition", {
      filter: function (node) {
        return (
          node.nodeType === 1 &&
          (node.classList.contains("admonition") ||
            node.classList.contains("alert") ||
            node.getAttribute("role") === "alert" ||
            node.classList.contains("notice"))
        );
      },
      replacement: function (content, node) {
        const el = node as HTMLElement;
        let title = "NOTE";
        if (el.classList.contains("admonition-danger") || el.classList.contains("alert-danger")) title = "DANGER";
        else if (el.classList.contains("admonition-warning") || el.classList.contains("alert-warning")) title = "WARNING";
        else if (el.classList.contains("admonition-important")) title = "IMPORTANT";
        else if (el.classList.contains("admonition-tip")) title = "TIP";

        const lines = content.trim().split("\n");
        return `\n\n> **${title}**\n> ${lines.join("\n> ")}\n\n`;
      }
    });

    // 4. 移除锚点链接
    this.turndownService.addRule("hashLinks", {
      filter: function (node) {
        return node.nodeType === 1 && node.tagName === "A" && node.classList.contains("hash-link");
      },
      replacement: function () {
        return "";
      }
    });

    // 排除不需要的元素
    this.turndownService.remove(["script", "style", "noscript", "iframe"]);
  }

  private getTargetFileName(url: string): string {
    const baseUrl = "https://nautilustrader.io/docs/latest/api_reference/";
    const cleanUrl = url.split("#")[0]; // 移除锚点
    
    if (cleanUrl === baseUrl || cleanUrl === baseUrl + "/") {
      return "00_overview.md";
    }

    const relative = cleanUrl.replace(baseUrl, "");
    // 获取第一个路径段，例如 adapters/betfair -> adapters
    const segment = relative.split("/").filter(Boolean)[0];
    return `${segment}.md`;
  }

  async collect_docs() {
    try {
      await this.start();
      let current_url = "https://nautilustrader.io/docs/latest/api_reference/";
      
      // 确保输出目录存在并清空旧文件
      await fs.mkdir(this.OUTPUT_DIR, { recursive: true });
      const files = await fs.readdir(this.OUTPUT_DIR);
      for (const file of files) {
        await fs.unlink(path.join(this.OUTPUT_DIR, file));
      }
      
      console.log(`开始采集文档到文件夹: ${this.OUTPUT_DIR}`);

      const visited = new Set<string>();

      while (this.isRunning && current_url) {
        // 标准化 URL
        const normalized_url = current_url.replace(/\/$/, "");
        if (visited.has(normalized_url)) {
          console.log(`跳过已访问的 URL: ${normalized_url}`);
          break; // 如果形成环路则退出
        }
        visited.add(normalized_url);

        console.log(`正在抓取 [${visited.size}]: ${current_url}`);
        await this.navigateToUrl(current_url);

        if (!this.page) {
          throw new Error("页面加载失败，page 对象为空");
        }

        // 等待主要内容加载
        await this.page.waitForSelector("article", { state: "visible", timeout: 15000 });

        // 获取页面数据
        // 获取页面数据
        const page_info = await this.page.evaluate(() => {
          const article = document.querySelector("article");
          if (!article) return null;

          // 提取 Next 链接信息
          const next_link_el = document.querySelector(".pagination-nav__link--next") as HTMLAnchorElement;
          const next_label_el = document.querySelector(".pagination-nav__link--next .pagination-nav__label");
          
          const next_label = next_label_el?.textContent?.trim() || "";
          const next_url = next_link_el?.href || "";

          // 获取主要内容 HTML 并进行初步清理
          let html = article.innerHTML;
          
          // 移除零宽空格等不可见字符
          html = html.replace(/[\u200B-\u200D\uFEFF]/g, "");

          const temp_div = document.createElement("div");
          temp_div.innerHTML = html;

          const selectors_to_remove = [
            ".theme-doc-footer-edit-meta-row",
            ".pagination-nav",
            ".hash-link",
            ".breadcrumbs",
            "nav[aria-label='breadcrumbs']",
            ".theme-doc-version-badge",
            ".table-of-contents",
            "nav",
            "footer",
            ".theme-doc-toc-mobile",
            "button",
            "header > a", // 移除 header 里的链接
          ];

          selectors_to_remove.forEach(selector => {
            temp_div.querySelectorAll(selector).forEach(el => el.remove());
          });

          // 进一步移除辅助文本（多语言或辅助按钮）
          temp_div.querySelectorAll("div, p, span, li, header").forEach(el => {
            const text = el.textContent?.trim();
            if (text === "On this page" || text === "Version: latest" || text?.startsWith("Version: ")) {
              el.remove();
            }
          });

          return {
            html: temp_div.innerHTML,
            next_label,
            next_url
          };
        });

        if (!page_info) {
          console.error("无法从当前页面提取数据");
          break;
        }

        // 转换为 Markdown
        const markdown = this.turndownService.turndown(page_info.html);
        
        // 确定目标文件
        const fileName = this.getTargetFileName(current_url);
        const filePath = path.join(this.OUTPUT_DIR, fileName);
        
        // 追加到对应文件
        await fs.appendFile(filePath, `\n\n${markdown}\n\n---\n\n`);
        console.log(`已保存到: ${fileName} (${current_url})`);

        // 停止逻辑
        if (page_info.next_label.toLowerCase().includes("developer guide") || 
            !page_info.next_url.includes("/api_reference/")) {
          console.log(`停止采集: 下一页 "${page_info.next_label}" 已超出范围。`);
          break;
        }

        current_url = page_info.next_url;
        await this.waitRandomTime(1000);
      }
    } catch (error) {
      console.error("采集文档时发生错误:", error);
    } finally {
      await this.stop();
      console.log(`采集任务完成。结果分类保存在: ${this.OUTPUT_DIR}`);
    }
  }
}
