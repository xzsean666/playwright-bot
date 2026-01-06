import { chromium } from "playwright";
import type { Browser, Page } from "playwright";
import fs from "fs/promises";

// 声明全局gc函数
declare global {
  interface Window {
    gc?: () => void;
  }
}

// 添加NodeJS全局gc函数声明
declare let gc: (() => void) | undefined;

// 创建一个基础爬虫类
export abstract class BaseScraper {
  protected browser: Browser | null = null;
  protected page: Page | null = null;
  protected isRunning = false;
  protected headless: boolean;
  private lastCacheClearTime: number;
  protected CACHE_CLEAR_INTERVAL: number = 1000 * 60 * 30; // 30分钟清理一次缓存
  private requestCount: number = 0;
  private readonly MAX_REQUESTS_BEFORE_RESTART: number = 50; // 每50个请求重启一次
  private readonly MEMORY_THRESHOLD: number = 500 * 1024 * 1024; // 500MB内存阈值
  private savedCookies: any[] = [];
  private savedLocalStorage: { [key: string]: string } = {};
  private savedSessionStorage: { [key: string]: string } = {};
  private readonly MAX_RESTART_ATTEMPTS: number = 3;
  private restartAttempts: number = 0;

  constructor(headless: boolean = true) {
    this.headless = headless;
    this.lastCacheClearTime = Date.now();
  }

  async start() {
    if (this.browser) return;

    try {
      this.browser = await chromium.launch({
        headless: this.headless ? true : false,
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--disable-blink-features=AutomationControlled",
          "--disable-dev-shm-usage", // 避免使用共享内存
          "--disable-gpu", // 禁用GPU加速
          "--disable-software-rasterizer", // 禁用软件光栅化
          "--disable-extensions", // 禁用扩展
          "--disable-default-apps", // 禁用默认应用
          "--disable-notifications", // 禁用通知
          "--disable-popup-blocking", // 禁用弹窗拦截
          "--disable-background-networking", // 禁用后台网络
          "--disable-background-timer-throttling", // 禁用后台计时器限制
          "--disable-backgrounding-occluded-windows", // 禁用后台窗口
          "--disable-breakpad", // 禁用崩溃报告
          "--disable-component-extensions-with-background-pages", // 禁用带后台页面的组件扩展
          "--disable-features=TranslateUI,BlinkGenPropertyTrees", // 禁用一些特性
          "--disable-ipc-flooding-protection", // 禁用IPC洪水保护
          "--disable-renderer-backgrounding", // 禁用渲染器后台
          "--enable-features=NetworkService,NetworkServiceInProcess", // 启用网络服务
          "--force-color-profile=srgb", // 强制使用sRGB颜色配置文件
          "--metrics-recording-only", // 仅记录指标
          "--no-first-run", // 禁用首次运行
          "--password-store=basic", // 使用基本密码存储
          "--use-mock-keychain", // 使用模拟密钥链
          "--js-flags=--max-old-space-size=512", // 限制JavaScript堆内存大小
        ],
        timeout: 30000,
      });

      this.page = await this.browser.newPage();

      const navigatorjs = `Object.defineProperty(navigator, 'webdriver', {
        get: () => undefined
      })`;
      await this.page.addInitScript(navigatorjs);

      // 设置浏览器视窗大小为 1920x1080
      await this.page.setViewportSize({
        width: 1920,
        height: 1080,
      });

      // 设置页面超时时间和用户代理
      await this.page.setDefaultTimeout(30000);
      await this.page.setDefaultNavigationTimeout(30000);
      await this.page.setExtraHTTPHeaders({
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
      });

      this.isRunning = true;
      this.restartAttempts = 0; // 重置重启计数
      // console.log("爬虫已启动并等待指令");
    } catch (error) {
      console.error("启动浏览器时出错:", error);
      throw new Error("无法启动浏览器");
    }
  }

  private async checkAndRestartIfNeeded() {
    const memoryUsage = process.memoryUsage();
    const heapUsed = memoryUsage.heapUsed;

    // 检查内存使用或请求次数
    if (
      heapUsed > this.MEMORY_THRESHOLD ||
      this.requestCount >= this.MAX_REQUESTS_BEFORE_RESTART
    ) {
      console.log(
        `触发自动重启 - 内存使用: ${Math.round(
          heapUsed / 1024 / 1024
        )}MB, 请求次数: ${this.requestCount}`
      );
      await this.restart();
      this.requestCount = 0;
    }
  }

  async navigateToUrl(url: string) {
    if (!this.page) {
      await this.start();
      if (!this.page) throw new Error("无法创建页面");
    }

    this.requestCount++;
    await this.checkAndRestartIfNeeded();

    await this.page.goto(url);
    await this.waitRandomTime(300);

    // 检查是否存在 Cloudflare 验证页面
    const cloudflareCheck = await this.page.evaluate(() => {
      const title = document.title;
      return title.includes("Just a moment");
    });

    if (cloudflareCheck) {
      console.log("检测到 Cloudflare 验证，请手动完成验证...");
      await this.waitRandomTime(5000);
      await this.moveAndClick(null, 520, 285);
    }
  }

  async waitRandomTime(max = 1000) {
    if (!this.page) return;

    const randomWaitTime = Math.floor(Math.random() * max) + max;
    await this.page.waitForTimeout(randomWaitTime);
  }

  async stop() {
    try {
      if (this.page && !this.page.isClosed()) {
        await this.saveBrowserState();
        await this.page.close().catch((e) => console.error("关闭页面失败:", e));
      }

      if (this.browser) {
        await this.browser
          .close()
          .catch((e) => console.error("关闭浏览器失败:", e));
        this.browser = null;
      }

      this.isRunning = false;
      console.log("爬虫已停止");
    } catch (error) {
      console.error("停止爬虫时出错:", error);
    } finally {
      this.browser = null;
      this.page = null;
      this.isRunning = false;
    }
  }

  isActive() {
    return this.isRunning;
  }

  private async saveBrowserState() {
    if (!this.page || this.page.isClosed()) return;

    try {
      // 保存 cookies
      this.savedCookies = await this.page.context().cookies();

      // 保存 localStorage
      this.savedLocalStorage = await this.page.evaluate(() => {
        const data: { [key: string]: string } = {};
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key) {
            data[key] = localStorage.getItem(key) || "";
          }
        }
        return data;
      });

      // 保存 sessionStorage
      this.savedSessionStorage = await this.page.evaluate(() => {
        const data: { [key: string]: string } = {};
        for (let i = 0; i < sessionStorage.length; i++) {
          const key = sessionStorage.key(i);
          if (key) {
            data[key] = sessionStorage.getItem(key) || "";
          }
        }
        return data;
      });
    } catch (error) {
      console.error("保存浏览器状态时出错:", error);
      // 这里我们不抛出错误，因为这是非关键操作
    }
  }

  private async restoreBrowserState() {
    if (!this.page || this.page.isClosed()) return;

    try {
      // 恢复 cookies
      if (this.savedCookies && this.savedCookies.length > 0) {
        await this.page.context().addCookies(this.savedCookies);
      }

      // 恢复 localStorage
      if (Object.keys(this.savedLocalStorage).length > 0) {
        await this.page.evaluate((data) => {
          Object.entries(data).forEach(([key, value]) => {
            localStorage.setItem(key, value);
          });
        }, this.savedLocalStorage);
      }

      // 恢复 sessionStorage
      if (Object.keys(this.savedSessionStorage).length > 0) {
        await this.page.evaluate((data) => {
          Object.entries(data).forEach(([key, value]) => {
            sessionStorage.setItem(key, value);
          });
        }, this.savedSessionStorage);
      }
    } catch (error) {
      console.error("恢复浏览器状态时出错:", error);
      // 这里我们不抛出错误，因为这是非关键操作
    }
  }

  async restart() {
    console.log("重启浏览器以释放内存和处理崩溃...");
    this.restartAttempts++;

    try {
      // 保存当前状态 (如果页面未崩溃)
      if (this.page && !this.page.isClosed()) {
        await this.saveBrowserState();
      }

      // 强制关闭浏览器，不管出现什么错误
      try {
        if (this.page && !this.page.isClosed()) {
          await this.page.close().catch(() => {});
        }
      } catch (e) {
        console.log("关闭页面时出错 (可能已崩溃)", e);
      }

      try {
        if (this.browser) {
          await this.browser.close().catch(() => {});
        }
      } catch (e) {
        console.log("关闭浏览器时出错 (可能已崩溃)", e);
      }

      // 确保引用被清理
      this.browser = null;
      this.page = null;
      this.isRunning = false;

      // 等待一段时间确保资源被释放
      const waitTime = Math.min(5000 * this.restartAttempts, 30000);
      console.log(`等待 ${waitTime}ms 后重新启动...`);
      await new Promise((resolve) => setTimeout(resolve, waitTime));

      // 确保没有剩余的Chrome进程 (仅在开发环境)
      if (process.env.NODE_ENV === "development") {
        try {
          const { execSync } = require("child_process");
          if (process.platform === "win32") {
            execSync("taskkill /F /IM chrome.exe /T", { stdio: "ignore" });
          } else if (process.platform === "linux") {
            execSync("pkill -f chrome", { stdio: "ignore" });
          } else if (process.platform === "darwin") {
            execSync("pkill -f Chrome", { stdio: "ignore" });
          }
        } catch (e) {
          // 忽略任何错误
        }
      }

      // 强制进行垃圾回收
      if (global.gc) {
        global.gc();
      }

      // 重新启动浏览器
      await this.start();

      // 恢复之前的状态
      await this.restoreBrowserState();

      console.log("浏览器重启完成，状态已恢复");

      // 重置计数器和重启次数
      if (this.isRunning) {
        this.restartAttempts = 0;
      }
    } catch (error: any) {
      console.error(
        `浏览器重启失败 (尝试次数: ${this.restartAttempts}):`,
        error
      );

      if (this.restartAttempts < this.MAX_RESTART_ATTEMPTS) {
        console.log(
          `再次尝试重启 (${this.restartAttempts}/${this.MAX_RESTART_ATTEMPTS})...`
        );
        // 递归调用但增加等待时间
        await new Promise((resolve) => setTimeout(resolve, 10000));
        return this.restart();
      } else {
        console.error(
          `重启浏览器失败，达到最大尝试次数 (${this.MAX_RESTART_ATTEMPTS})`
        );
        throw new Error("浏览器无法重启，请检查系统资源或重启应用");
      }
    }
  }

  async clearCache() {
    if (!this.page || this.page.isClosed()) return;

    console.log("清理浏览器缓存...");
    try {
      // 保存当前状态
      await this.saveBrowserState();

      // 清除缓存
      await this.page.evaluate(() => {
        if ("caches" in window) {
          caches.keys().then((keys) => {
            keys.forEach((key) => caches.delete(key));
          });
        }
      });

      // 清理DOM和JavaScript对象
      await this.page.evaluate(() => {
        // 移除所有图片
        document.querySelectorAll("img").forEach((img) => img.remove());

        // 移除所有视频
        document.querySelectorAll("video").forEach((video) => video.remove());

        // 移除所有iframe
        document
          .querySelectorAll("iframe")
          .forEach((iframe) => iframe.remove());

        // 清理未使用的JavaScript对象
        if (window.gc) {
          window.gc();
        }

        // 清理内存中的图片缓存
        if (window.performance) {
          const memory = (window.performance as any).memory;
          if (memory) {
            console.log("Memory usage before cleanup:", memory.usedJSHeapSize);
          }
        }
      });

      // 清理浏览器缓存
      await this.page.evaluate(() => {
        if (window.performance && window.performance.clearResourceTimings) {
          window.performance.clearResourceTimings();
        }
      });

      // 恢复之前的状态
      await this.restoreBrowserState();

      this.lastCacheClearTime = Date.now();
      console.log("浏览器缓存清理完成，状态已恢复");
    } catch (error: any) {
      console.error("清理缓存时出错:", error);

      // 如果清理缓存时发生错误，尝试重启浏览器
      if (
        error.message?.includes("Page crashed") ||
        !this.page ||
        this.page.isClosed()
      ) {
        console.log("清理缓存时检测到页面崩溃，尝试重启浏览器...");
        await this.restart();
      }
    }
  }
  async writeToFile(html: string, filename: string): Promise<void> {
    try {
      await fs.writeFile(`./temp/${filename}`, html, "utf-8");
      console.log(`HTML已成功保存到 ${filename}`);
    } catch (error) {
      console.error(`保存HTML文件时出错: ${error}`);
    }
  }

  shouldClearCache(): boolean {
    return (
      this.CACHE_CLEAR_INTERVAL > 0 &&
      Date.now() - this.lastCacheClearTime > this.CACHE_CLEAR_INTERVAL
    );
  }

  private async humanMove(
    startX: number,
    startY: number,
    endX: number,
    endY: number
  ) {
    if (!this.page || this.page.isClosed()) return;

    // 使用贝塞尔曲线生成更自然的移动路径
    const steps = Math.floor(Math.random() * 15) + 15; // 15-30个路径点
    const controlPoint1 = {
      x: startX + (endX - startX) * 0.3 + (Math.random() * 100 - 50),
      y: startY + (endY - startY) * 0.3 + (Math.random() * 100 - 50),
    };
    const controlPoint2 = {
      x: startX + (endX - startX) * 0.7 + (Math.random() * 100 - 50),
      y: startY + (endY - startY) * 0.7 + (Math.random() * 100 - 50),
    };

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      // 三次贝塞尔曲线
      const curX =
        Math.pow(1 - t, 3) * startX +
        3 * Math.pow(1 - t, 2) * t * controlPoint1.x +
        3 * (1 - t) * Math.pow(t, 2) * controlPoint2.x +
        Math.pow(t, 3) * endX;
      const curY =
        Math.pow(1 - t, 3) * startY +
        3 * Math.pow(1 - t, 2) * t * controlPoint1.y +
        3 * (1 - t) * Math.pow(t, 2) * controlPoint2.y +
        Math.pow(t, 3) * endY;

      // 添加随机抖动
      const jitterX = (Math.random() * 4 - 2) * (1 - t); // 越接近目标抖动越小
      const jitterY = (Math.random() * 4 - 2) * (1 - t);

      await this.page.mouse.move(curX + jitterX, curY + jitterY);

      // 随机的移动速度变化
      const speedVariation = Math.random() * 30 + 10; // 10-40ms
      await this.page.waitForTimeout(speedVariation);
    }
  }

  async moveAndClick(selector: string | null, x?: number, y?: number) {
    if (!this.page || this.page.isClosed()) {
      console.log("页面不可用，无法执行点击操作");
      return;
    }

    try {
      if (selector) {
        await this.page.waitForSelector(selector, { state: "visible" });
        const element = await this.page.$(selector);
        if (!element) throw new Error("Element not found");

        const box = await element.boundingBox();
        if (!box) throw new Error("Cannot get element position");

        // 计算目标点（添加随机偏移，避免总是点击元素中心）
        const targetX = box.x + box.width * (0.3 + Math.random() * 0.4);
        const targetY = box.y + box.height * (0.3 + Math.random() * 0.4);

        const viewportSize = await this.page.viewportSize();
        const startX = viewportSize?.width ? viewportSize.width / 2 : 0;
        const startY = viewportSize?.height ? viewportSize.height / 2 : 0;

        await this.humanMove(startX, startY, targetX, targetY);

        // 在点击前添加随机犹豫时间
        const hesitationTime = Math.random() * 500 + 200; // 200-700ms
        await this.page.waitForTimeout(hesitationTime);

        // 点击前的小范围移动
        for (let i = 0; i < 3; i++) {
          const jitterX = Math.random() * 4 - 2;
          const jitterY = Math.random() * 4 - 2;
          await this.page.mouse.move(targetX + jitterX, targetY + jitterY);
          await this.page.waitForTimeout(Math.random() * 50 + 20);
        }

        // 模拟人类点击（包含按下和释放的时间差）
        await this.page.mouse.down({ button: "left", clickCount: 1 });
        await this.page.waitForTimeout(Math.random() * 100 + 50);
        await this.page.mouse.up({ button: "left", clickCount: 1 });
      } else if (typeof x === "number" && typeof y === "number") {
        const viewportSize = await this.page.viewportSize();
        const startX = viewportSize?.width ? viewportSize.width / 2 : 0;
        const startY = viewportSize?.height ? viewportSize.height / 2 : 0;

        await this.humanMove(startX, startY, x, y);

        // 在点击前添加随机犹豫时间
        const hesitationTime = Math.random() * 500 + 200;
        await this.page.waitForTimeout(hesitationTime);

        // 点击前的小范围移动
        for (let i = 0; i < 3; i++) {
          const jitterX = Math.random() * 4 - 2;
          const jitterY = Math.random() * 4 - 2;
          await this.page.mouse.move(x + jitterX, y + jitterY);
          await this.page.waitForTimeout(Math.random() * 50 + 20);
        }

        await this.page.mouse.down({ button: "left", clickCount: 1 });
        await this.page.waitForTimeout(Math.random() * 100 + 50);
        await this.page.mouse.up({ button: "left", clickCount: 1 });
      }
    } catch (error) {
      console.error("移动或点击操作失败:", error);
      throw error;
    }
  }

  async moveAndClickWithOffset(
    selector: string,
    options: {
      right?: boolean;
      bottom?: boolean;
      left?: boolean;
      top?: boolean;
      offsetX?: number;
      offsetY?: number;
    } = {}
  ) {
    if (!this.page || this.page.isClosed()) {
      console.log("页面不可用，无法执行点击操作");
      return;
    }

    try {
      const formattedSelector = this.getSelector(selector);
      await this.page.waitForSelector(formattedSelector, { state: "visible" });
      const element = await this.page.$(formattedSelector);
      if (!element) throw new Error("Element not found");

      const box = await element.boundingBox();
      if (!box) throw new Error("Cannot get element position");

      // 计算目标点
      let targetX = box.x; // 默认是左边缘
      let targetY = box.y; // 默认是上边缘

      // 根据选项调整位置
      if (options.right) {
        targetX =
          box.x + box.width + (options.offsetX || Math.random() * 10 + 5);
      } else if (options.left) {
        targetX = box.x - (options.offsetX || Math.random() * 10 + 5);
      } else {
        targetX = box.x + (options.offsetX || 0); // 如果没有指定方向，就直接使用偏移量
      }

      if (options.bottom) {
        targetY =
          box.y + box.height + (options.offsetY || Math.random() * 10 + 5);
      } else if (options.top) {
        targetY = box.y - (options.offsetY || Math.random() * 10 + 5);
      } else {
        targetY = box.y + (options.offsetY || 0); // 如果没有指定方向，就直接使用偏移量
      }

      // 获取当前鼠标位置
      const viewportSize = await this.page.viewportSize();
      const startX = viewportSize?.width ? viewportSize.width / 2 : 0;
      const startY = viewportSize?.height ? viewportSize.height / 2 : 0;

      // 人性化移动鼠标
      await this.humanMove(startX, startY, targetX, targetY);

      // 随机短暂停顿
      await this.page.waitForTimeout(Math.random() * 200 + 100);

      // 模拟人类点击
      await this.page.mouse.down({ button: "left", clickCount: 1 });
      await this.page.waitForTimeout(Math.random() * 100 + 50);
      await this.page.mouse.up({ button: "left", clickCount: 1 });
    } catch (error) {
      console.error("移动或点击操作失败:", error);
      throw error;
    }
  }

  private isXPath(selector: string): boolean {
    return (
      selector.startsWith("/") ||
      selector.startsWith("./") ||
      selector.startsWith("xpath=")
    );
  }

  private getSelector(selector: string): string {
    return this.isXPath(selector) && !selector.startsWith("xpath=")
      ? `xpath=${selector}`
      : selector;
  }

  // 定义子类需要实现的抽象方法
  // abstract navigateToProfile(username: string): Promise<void>;
  // abstract getPosts(count: number): Promise<any[]>;
}
