import fetch from 'node-fetch';
import * as cheerio from 'cheerio';

async function getProductImages(url) {
  try {
    const response = await fetch(url);
    const html = await response.text();
    const $ = cheerio.load(html);
    
    // Extract product images
    const images = [];
    
    // Try to find images in common Alibaba patterns
    $('img[src*="alicdn.com"]').each((i, el) => {
      const src = $(el).attr('src');
      if (src && src.includes('kf/') && (src.endsWith('.jpg') || src.endsWith('.png'))) {
        images.push(src);
      }
    });
    
    // Also try data-src attribute
    $('img[data-src*="alicdn.com"]').each((i, el) => {
      const dataSrc = $(el).attr('data-src');
      if (dataSrc && dataSrc.includes('kf/') && (dataSrc.endsWith('.jpg') || dataSrc.endsWith('.png'))) {
        images.push(dataSrc);
      }
    });
    
    // Filter unique images and limit to 10
    const uniqueImages = [...new Set(images)].slice(0, 10);
    console.log('Found product images:');
    uniqueImages.forEach((img, index) => {
      console.log(`${index + 1}. ${img}`);
    });
    
    return uniqueImages;
  } catch (error) {
    console.error('Error fetching product images:', error.message);
    return [];
  }
}

// Run the script
const productUrl = 'https://www.alibaba.com/product-detail/WAKE-Pneumatic-Front-Bicycle-Fork-120mm_1600257480698.html?spm=a2700.shop_pl.41413.1.574e7121dxsSBQ';
getProductImages(productUrl);
