
import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('../weverse_test.html', 'utf8');
const $ = cheerio.load(html);
const jsonData = $('#__NEXT_DATA__').html();
const data = JSON.parse(jsonData);

fs.writeFileSync('weverse_data.json', JSON.stringify(data, null, 2));
console.log('JSON data saved to weverse_data.json');
