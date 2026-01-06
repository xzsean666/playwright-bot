import { CongressScraper } from "../congress_scraper";

async function main() {
  const scraper = new CongressScraper(false);

  try {
    console.log("Starting Congress search...");
    const results = await scraper.searchCongress();
    console.log("Search results:", results);
  } catch (error) {
    console.error("Error during scraping:", error);
  } finally {
    // await scraper.stop();
  }
}

main().catch(console.error);
