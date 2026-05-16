
import fs from 'fs';
const data = JSON.parse(fs.readFileSync('weverse_data.json', 'utf8'));

const queries = data.props.pageProps.$dehydratedState.queries;
queries.forEach((q, i) => {
  console.log(`Query ${i}:`);
  console.log(`  Key: ${JSON.stringify(q.queryKey)}`);
  const d = q.state.data;
  if (Array.isArray(d)) {
    console.log(`  Data: Array (${d.length} items)`);
    if (d.length > 0) console.log(`  First item sample: ${d[0].name || d[0].title || 'no name'}`);
  } else if (d && d.productCards) {
    console.log(`  Data: Object with productCards (${d.productCards.length} items)`);
    if (d.productCards.length > 0) console.log('  First card sample:', JSON.stringify(d.productCards[0], null, 2));
  } else {
    console.log(`  Data: ${typeof d}`);
  }
});
