
import fs from 'fs';
const data = JSON.parse(fs.readFileSync('weverse_data.json', 'utf8'));

function findKey(obj, targetKey, path = '') {
  if (!obj || typeof obj !== 'object') return;
  if (Array.isArray(obj)) {
    obj.forEach((item, i) => findKey(item, targetKey, `${path}[${i}]`));
  } else {
    for (const key in obj) {
      if (key === targetKey) {
        console.log(`Found "${targetKey}" at: ${path}.${key}`);
        if (Array.isArray(obj[key])) {
          console.log(`  It is an array with ${obj[key].length} items.`);
          if (obj[key].length > 0) {
            console.log('  First item:', JSON.stringify(obj[key][0]).substring(0, 200));
          }
        }
      }
      findKey(obj[key], targetKey, `${path}.${key}`);
    }
  }
}

findKey(data, 'saleName');
findKey(data, 'title');
findKey(data, 'name');
