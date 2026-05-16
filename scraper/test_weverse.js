
import { fetchWeverseProducts } from './src/weverse.js';
import { ARTISTS } from './src/config.js';

async function test() {
  console.log('Testing Weverse scraper...');
  const btsUrl = ARTISTS[0].weverseShopUrl;
  const products = await fetchWeverseProducts(btsUrl);
  
  console.log(`Successfully fetched ${products.length} products for BTS.`);
  if (products.length > 0) {
    console.log('Sample products:');
    products.slice(0, 10).forEach((p, i) => {
      console.log(`${i+1}. ${p.name} (${p.price})`);
    });
  }
}

test();
