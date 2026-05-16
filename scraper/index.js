
import dotenv from 'dotenv';
import { ARTISTS, SNS_CHANNELS } from './src/config.js';
import { fetchWeverseProducts } from './src/weverse.js';
import { fetchSnsReviews } from './src/sns.js';
import { createClient } from '@supabase/supabase-js';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL || '',
  process.env.SUPABASE_KEY || ''
);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

async function analyzeReview(content) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `
      다음 K-POP 굿즈 리뷰를 분석해서 JSON 형식으로 응답해줘.
      리뷰 내용: "${content}"
      
      형식:
      {
        "sentiment": "긍정" | "부정" | "중립",
        "category": "디자인/퀄리티" | "가격" | "배송/CS" | "바이럴",
        "score": 1부터 5까지의 점수,
        "summary": "한줄 요약"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return JSON.parse(response.text());
  } catch (error) {
    console.error('Error analyzing review with Gemini:', error.message);
    return null;
  }
}

async function main() {
  console.log('Starting K-Merch Radar Scraper...');

  for (const artist of ARTISTS) {
    console.log(`\n--- Processing Artist: ${artist.name} ---`);
    const products = await fetchWeverseProducts(artist.weverseShopUrl);
    console.log(`Found ${products.length} products.`);

    for (const product of products.slice(0, 5)) { // 상위 5개 상품 처리
      console.log(`  Product: ${product.name}`);
      
      // 1. 상품 정보 저장 (upsert: sale_id가 같으면 업데이트)
      const { data: savedProduct, error: productError } = await supabase
        .from('products')
        .upsert({
          sale_id: product.saleId,
          name: product.name,
          artist_name: artist.name,
          price: parseInt(product.price.replace(/[^0-9]/g, '')) || 0,
          original_price: product.originalPrice || 0,
          image_url: product.imageUrl,
          link: product.link,
          status: product.status
        }, { onConflict: 'sale_id' }) 
        .select()
        .single();

      if (productError) {
        console.error('    Error saving product:', productError.message);
        continue;
      }

      // 2. 각 채널별 리뷰 수집 (여기서는 예시로 인스티즈만)
      for (const channel of ['instiz']) {
        const reviews = await fetchSnsReviews(artist.name, product.name, channel);
        
        for (const review of reviews) {
          // LLM 분석은 나중에 API 키 넣으면 활성화 (지금은 기본값)
          // const analysis = await analyzeReview(review.content);
          const analysis = { sentiment: '중립', category: '바이럴', score: 3, summary: '분석 대기 중' };

          const { error: reviewError } = await supabase
            .from('reviews')
            .insert({
              product_id: savedProduct.id,
              product_name: product.name,
              artist_name: artist.name,
              channel: review.channel,
              content: review.content,
              author: review.author,
              url: review.url,
              sentiment: analysis.sentiment,
              category: analysis.category,
              score: analysis.score,
              summary: analysis.summary
            });

          if (reviewError) console.error('    Error saving review:', reviewError.message);
        }
      }
    }
  }

  console.log('\nScraping completed.');
}

main().catch(console.error);
