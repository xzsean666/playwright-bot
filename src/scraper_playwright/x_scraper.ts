import { BaseScraper } from "./base_scraper";

// X平台的特定实现
export class XScraper extends BaseScraper {
  private readonly MAX_RETRIES = 3;
  private totalCrashCount = 0;

  constructor(headless: boolean = true) {
    super(headless);
    // 自定义缓存清理间隔为15分钟
    this.CACHE_CLEAR_INTERVAL = 1000 * 60 * 60 * 6;
    console.log("XScraper初始化完成，设置了更严格的缓存清理和崩溃恢复策略");
  }

  async navigateToProfile(username: string) {
    // 检查是否需要清理缓存
    if (this.shouldClearCache()) {
      await this.clearCache();
    }

    let retries = 0;
    while (retries < this.MAX_RETRIES) {
      try {
        if (!this.page || this.page.isClosed()) {
          console.log("页面已关闭或未初始化，重新启动浏览器...");
          await this.restart();
        }

        if (!this.page) {
          throw new Error("无法创建浏览器页面，请检查系统资源");
        }

        const url = `https://x.com/${username}`;
        console.log(`正在导航到 ${url}，尝试次数: ${retries + 1}`);

        // 设置更长的导航超时时间
        await this.page!.goto(url, { timeout: 60000 });

        // 50%概率刷新页面
        if (Math.random() < 0.5) {
          await this.waitRandomTime();
          await this.page!.reload();
          await this.waitRandomTime();
        }

        await this.page!.waitForSelector("article", { timeout: 30000 });
        console.log(`成功加载 ${username} 的 X 主页`);
        return;
      } catch (error: any) {
        retries++;
        console.error(
          `导航到 ${username} 失败 (${retries}/${this.MAX_RETRIES}):`,
          error
        );

        // 处理页面崩溃
        if (
          error.message?.includes("Page crashed") ||
          !this.page ||
          this.page.isClosed()
        ) {
          this.totalCrashCount++;
          console.log(
            `检测到页面崩溃，这是第 ${this.totalCrashCount} 次崩溃，正在重启浏览器...`
          );
          await this.restart();
          await this.waitRandomTime(3000); // 崩溃后等待更长时间
        }

        if (retries >= this.MAX_RETRIES) {
          throw new Error(
            `无法导航到 ${username} 的个人资料，超过最大重试次数 (${this.MAX_RETRIES})`
          );
        }

        // 指数退避策略
        const waitTime = Math.min(2000 * Math.pow(2, retries), 30000);
        console.log(`等待 ${waitTime}ms 后重试...`);
        await new Promise((resolve) => setTimeout(resolve, waitTime));
      }
    }
  }

  async getPosts(count: number = 10) {
    let retries = 0;
    while (retries < this.MAX_RETRIES) {
      try {
        if (!this.page || this.page.isClosed()) {
          console.log("页面已关闭或未初始化，重新启动浏览器...");
          await this.restart();
        }

        if (!this.page) {
          throw new Error("无法创建浏览器页面，请检查系统资源");
        }

        const posts: any = [];
        let previousHeight = 0;
        let scrollAttempts = 0;
        const MAX_SCROLL_ATTEMPTS = 10;

        while (posts.length < count && scrollAttempts < MAX_SCROLL_ATTEMPTS) {
          try {
            const newPosts = await this.page!.$$eval("article", (articles) => {
              return articles.map((article) => {
                const timeElement = article.querySelector("time");
                const timestamp = timeElement
                  ? timeElement.getAttribute("datetime")
                  : "";

                const textElement = article.querySelector(
                  '[data-testid="tweetText"]'
                );
                const text = textElement ? textElement.textContent : "";

                // 获取统计数据
                const stats = {
                  likes:
                    article.querySelector('[data-testid="like"]')
                      ?.textContent || "0",
                  retweets:
                    article.querySelector('[data-testid="retweet"]')
                      ?.textContent || "0",
                  replies:
                    article.querySelector('[data-testid="reply"]')
                      ?.textContent || "0",
                };

                // 获取推文链接
                const link =
                  article.querySelector("time")?.closest("a")?.href || "";

                // 获取媒体内容
                const mediaElements = article.querySelectorAll(
                  'img[src*="/media/"]'
                );
                const media = Array.from(mediaElements).map(
                  (img) => (img as HTMLImageElement).src
                );

                return {
                  timestamp,
                  text,
                  stats,
                  link,
                  media,
                };
              });
            });

            for (const post of newPosts) {
              if (!posts.some((p) => p.timestamp === post.timestamp)) {
                posts.push(post);
              }
            }

            await this.page!.evaluate(() =>
              window.scrollTo(0, document.body.scrollHeight)
            );
            await this.waitRandomTime();

            const currentHeight = await this.page!.evaluate(
              () => document.body.scrollHeight
            );

            if (currentHeight === previousHeight) {
              scrollAttempts++;
            } else {
              scrollAttempts = 0;
            }

            previousHeight = currentHeight;

            // 如果已经获取到足够的帖子，则退出
            if (posts.length >= count) break;
          } catch (scrollError: any) {
            console.error("滚动或提取帖子时出错:", scrollError);

            // 如果在滚动过程中发生页面崩溃，则跳出内部循环，进入外部重试逻辑
            if (
              scrollError.message?.includes("Page crashed") ||
              !this.page ||
              this.page.isClosed()
            ) {
              this.totalCrashCount++;
              console.log(
                `滚动时检测到页面崩溃，这是第 ${this.totalCrashCount} 次崩溃`
              );
              throw scrollError;
            }

            // 其他错误则继续滚动尝试
            scrollAttempts++;
            await this.waitRandomTime(1000);
          }
        }

        // console.log(`成功获取 ${posts.length} 条帖子`);
        return posts.slice(0, count);
      } catch (error: any) {
        retries++;
        console.error(`获取帖子失败 (${retries}/${this.MAX_RETRIES}):`, error);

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
            `无法获取帖子，超过最大重试次数 (${this.MAX_RETRIES})`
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
}
