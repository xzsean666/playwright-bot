import { BaseScraper } from "./base_scraper";

export class CongressScraper extends BaseScraper {
  private readonly BASE_URL = "https://www.congress.gov/search";
  private readonly MAX_RETRIES = 3;

  constructor(headless: boolean = true) {
    super(headless);
  }

  async searchCongress() {
    let retries = 0;
    while (retries < this.MAX_RETRIES) {
      try {
        if (!this.isRunning) {
          await this.start();
        }

        if (!this.page || this.page.isClosed()) {
          console.log("页面已关闭或未初始化，重新启动浏览器...");
          await this.restart();
          if (!this.page) throw new Error("无法创建浏览器页面");
        }

        // congressNumber: string
        const searchParams = new URLSearchParams({
          q: JSON.stringify({
            // congress: [congressNumber],
            source: "all",
          }),
        });

        const url = `${this.BASE_URL}?${searchParams.toString()}`;
        await this.navigateToUrl(url);
        await this.waitRandomTime();
        // const html = await this.page.content();
        // await this.writeToFile(html, "congress.html");

        // Wait for the main list to load
        await this.page.waitForSelector("#main > ol", { timeout: 30000 });
        await this.page.waitForSelector(".visualIndicator", { timeout: 30000 });

        // Get all list items
        const results = await this.page.$$eval("#main > ol > li", (items) => {
          return items
            .map((item) => {
              const titleElement = item.querySelector(".result-title");
              const headingElement = item.querySelector(
                ".result-heading a"
              ) as HTMLAnchorElement;
              const sponsorLine = item.querySelector(".result-item");
              const categoryElement = item.querySelector(".visualIndicator");

              // Skip items without visualIndicator by returning null
              if (!categoryElement) {
                return null;
              }

              // Extract date from sponsor line
              const sponsorText = sponsorLine?.textContent || "";
              const dateMatch = sponsorText.match(
                /Introduced (\d{2}\/\d{2}\/\d{4})/
              );
              const date = dateMatch ? dateMatch[1] : "";

              return {
                title: titleElement?.textContent?.trim() || "",
                date: date,
                url: headingElement?.href || "",
                category: categoryElement?.textContent?.trim() || "",
                content: item.innerHTML.trim(),
              };
            })
            .filter((item) => item !== null); // Filter out null items
        });

        return results;
      } catch (error: any) {
        retries++;
        console.error(
          `搜索国会数据失败 (${retries}/${this.MAX_RETRIES}):`,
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
            `无法搜索国会数据，超过最大重试次数 (${this.MAX_RETRIES})`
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

  async getBillDetails(billUrl: string) {
    let retries = 0;
    while (retries < this.MAX_RETRIES) {
      try {
        if (!this.isRunning) {
          await this.start();
        }

        if (!this.page || this.page.isClosed()) {
          console.log("页面已关闭或未初始化，重新启动浏览器...");
          await this.restart();
          if (!this.page) throw new Error("无法创建浏览器页面");
        }

        await this.navigateToUrl(billUrl);
        await this.waitRandomTime();

        // Wait for the bill details to load
        await this.page.waitForSelector(".bill-summary", { timeout: 30000 });

        const billDetails = await this.page.evaluate(() => {
          const summaryElement = document.querySelector(".bill-summary");
          const sponsorElement = document.querySelector(".sponsor");
          const statusElement = document.querySelector(".status");

          return {
            summary: summaryElement?.textContent?.trim() || "",
            sponsor: sponsorElement?.textContent?.trim() || "",
            status: statusElement?.textContent?.trim() || "",
            fullText: document.body.innerText,
          };
        });

        return billDetails;
      } catch (error: any) {
        retries++;
        console.error(
          `获取法案详情失败 (${retries}/${this.MAX_RETRIES}):`,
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
            `无法获取法案详情，超过最大重试次数 (${this.MAX_RETRIES})`
          );
        }

        // 指数退避策略
        const waitTime = Math.min(2000 * Math.pow(2, retries), 30000);
        console.log(`等待 ${waitTime}ms 后重试...`);
        await new Promise((resolve) => setTimeout(resolve, waitTime));
      }
    }

    // 如果所有重试都失败，返回空对象
    return {
      summary: "",
      sponsor: "",
      status: "",
      fullText: "",
    };
  }
}
