
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL || '',
  process.env.SUPABASE_KEY || ''
);

async function checkData() {
  const { count: productCount, error: pError } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true });

  const { count: reviewCount, error: rError } = await supabase
    .from('reviews')
    .select('*', { count: 'exact', head: true });

  if (pError || rError) {
    console.error('Error checking data:', pError?.message || rError?.message);
    return;
  }

  console.log(`Successfully connected to Supabase!`);
  console.log(`Current Products in DB: ${productCount}`);
  console.log(`Current Reviews in DB: ${reviewCount}`);
  
  if (productCount > 0) {
    const { data: latestProducts } = await supabase
      .from('products')
      .select('name, artist_name, price')
      .order('scraped_at', { ascending: false })
      .limit(3);
    
    console.log('\nLatest 3 products:');
    latestProducts.forEach((p, i) => console.log(`${i+1}. [${p.artist_name}] ${p.name} - ${p.price}`));
  }
}

checkData();
