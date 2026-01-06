import { BaseScraper } from "./base_scraper";

export class BlsScraper extends BaseScraper {
  private baseUrl: string;
  private readonly MAX_RETRIES = 3;

  constructor(headless: boolean = true) {
    super(headless);
    this.baseUrl = "https://www.bls.gov/";
  }

  async getNewsReleases(): Promise<
    Array<{ title: string; date: string; url: string }>
  > {
    let retries = 0;
    while (retries < this.MAX_RETRIES) {
      try {
        await this.navigateToUrl(`${this.baseUrl}bls/newsrels.htm`);
        await this.waitRandomTime();

        if (!this.page || this.page.isClosed()) {
          console.log("页面已关闭或未初始化，重新启动浏览器...");
          await this.restart();
          if (!this.page) throw new Error("无法创建浏览器页面");
        }

        // 等待选择器加载并获取最新发布的文本和链接
        const latestReleases = await this.page.$$eval(
          "#bodytext > div.bls > ul:nth-child(4) li",
          (elements) =>
            elements.map((el) => {
              const anchor = el.querySelector("a");
              const modifiedAnchor = anchor?.href.replace(".toc.htm", ".htm");
              const title = anchor?.textContent?.trim() || "";

              // 克隆节点以保留原始内容
              const clone = el.cloneNode(true) as HTMLElement;
              // 移除克隆节点中的a标签
              const anchorInClone = clone.querySelector("a");
              if (anchorInClone) {
                anchorInClone.remove();
              }
              // 获取剩余文本
              const date = clone.textContent?.trim() || "";

              return {
                title,
                date,
                url: modifiedAnchor || "",
              };
            })
        );

        return latestReleases;
      } catch (error: any) {
        retries++;
        console.error(
          `获取新闻发布失败 (${retries}/${this.MAX_RETRIES}):`,
          error
        );

        // 处理页面崩溃
        if (
          error.message?.includes("Page crashed") ||
          !this.page ||
          this.page.isClosed()
        ) {
          console.log("检测到页面崩溃，重启浏览器...");
          await this.restart();
          await this.waitRandomTime(3000);
        }

        if (retries >= this.MAX_RETRIES) {
          throw new Error(
            `无法获取新闻发布，超过最大重试次数 (${this.MAX_RETRIES})`
          );
        }

        // 指数退避策略
        const waitTime = Math.min(2000 * Math.pow(2, retries), 30000);
        console.log(`等待 ${waitTime}ms 后重试...`);
        await new Promise((resolve) => setTimeout(resolve, waitTime));
      }
    }

    // 如果所有重试都失败，返回空数组
    return [];
  }

  async getReleaseContent(url: string): Promise<string> {
    let retries = 0;
    while (retries < this.MAX_RETRIES) {
      try {
        await this.navigateToUrl(url);
        await this.waitRandomTime();

        if (!this.page || this.page.isClosed()) {
          console.log("页面已关闭或未初始化，重新启动浏览器...");
          await this.restart();
          if (!this.page) throw new Error("无法创建浏览器页面");
        }

        // 等待主要内容和最后修改日期元素都加载完成
        await this.page.waitForSelector("#main-content-full-width");
        await this.page.waitForSelector("span.update strong");

        // 获取主要内容
        const content = await this.page.$eval(
          "#main-content-full-width",
          (element) => element.innerHTML
        );

        return content;
      } catch (error: any) {
        retries++;
        console.error(
          `获取发布内容失败 (${retries}/${this.MAX_RETRIES}):`,
          error
        );

        // 处理页面崩溃
        if (
          error.message?.includes("Page crashed") ||
          !this.page ||
          this.page.isClosed()
        ) {
          console.log("检测到页面崩溃，重启浏览器...");
          await this.restart();
          await this.waitRandomTime(3000);
        }

        if (retries >= this.MAX_RETRIES) {
          throw new Error(
            `无法获取发布内容，超过最大重试次数 (${this.MAX_RETRIES})`
          );
        }

        // 指数退避策略
        const waitTime = Math.min(2000 * Math.pow(2, retries), 30000);
        console.log(`等待 ${waitTime}ms 后重试...`);
        await new Promise((resolve) => setTimeout(resolve, waitTime));
      }
    }

    // 如果所有重试都失败，返回空字符串
    return "";
  }
}
