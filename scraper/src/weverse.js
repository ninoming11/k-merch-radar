
import axios from 'axios';
import * as cheerio from 'cheerio';

/**
 * 위버스샵 아티스트 페이지에서 상품 목록을 가져옵니다.
 * @param {string} url 아티스트 샵 URL
 * @returns {Promise<Array>} 상품 정보 배열
 */
export async function fetchWeverseProducts(url) {
  try {
    const { data: html } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    const $ = cheerio.load(html);
    const jsonData = $('#__NEXT_DATA__').html();
    
    if (!jsonData) {
      console.warn('Could not find __NEXT_DATA__ in Weverse page.');
      return [];
    }

    const parsedData = JSON.parse(jsonData);
    const queries = parsedData?.props?.pageProps?.$dehydratedState?.queries || [];
    
    // '/sales'가 포함된 쿼리 키를 가진 쿼리 찾기
    const salesQuery = queries.find(q => {
      const key = JSON.stringify(q.queryKey);
      return key.includes('/sales') && q.state?.data?.productCards;
    });

    if (!salesQuery) {
      console.warn('Could not find sales query in __NEXT_DATA__.');
      return [];
    }

    const productList = salesQuery.state.data.productCards;

    return productList.map(item => ({
      name: item.name,
      price: item.price?.salePrice ? `KRW ${item.price.salePrice.toLocaleString()}` : 'N/A',
      originalPrice: item.price?.originalPrice,
      imageUrl: item.thumbnailImageUrl,
      link: item.saleId ? `https://shop.weverse.io/ko/shop/KRW/artists/2/sales/${item.saleId}` : null,
      saleId: item.saleId,
      status: item.status,
      scrapedAt: new Date().toISOString()
    }));

  } catch (error) {
    console.error(`Error fetching Weverse products from ${url}:`, error.message);
    return [];
  }
}
