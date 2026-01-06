import { BlsScraper } from "../bls_scraper";
const blsScraper = new BlsScraper(false);

async function main() {
  await blsScraper.start();
  const newsReleases = await blsScraper.getNewsReleases();
  console.log(newsReleases);
  const content = await blsScraper.getReleaseContent(newsReleases[0].url);
  console.log(content);
}

main();
