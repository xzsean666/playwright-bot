import { NautilusTraderDocsCollector } from "./nautilustrader_docs_collector";

/**
 * 执行 NautilusTrader 文档采集任务
 * 
 * 该脚本会启动 Playwright 爬虫，访问 API Reference，
 * 并将内容按模块拆分保存到 src/services/nautilus_docs/ 文件夹中。
 */
async function run() {
  const collector = new NautilusTraderDocsCollector(true); // true 表示无头模式运行
  try {
    console.log("正在启动 NautilusTrader 文档采集器...");
    await collector.collect_docs();
    console.log("采集任务正常结束。");
  } catch (error) {
    console.error("执行采集时发生未捕获的错误:", error);
    process.exit(1);
  }
}

run();
