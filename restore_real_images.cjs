const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.tsx'));

let imgCounter = 1;
const numImages = 26;

files.forEach(file => {
  const filePath = path.join(srcDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/src="\/images\/basketball_[^"]+\.jpg"|src=\{stageDeBasketball\}/g, (match) => {
      const replacement = `src="/images/real/img_${imgCounter}.jpeg"`;
      imgCounter = (imgCounter % numImages) + 1;
      return replacement;
  });

  content = content.replace(/url\('\/images\/basketball_[^']+\.jpg'\)|url\('\{stageDeBasketball\}'\)/g, (match) => {
      const replacement = `url('/images/real/img_${imgCounter}.jpeg')`;
      imgCounter = (imgCounter % numImages) + 1;
      return replacement;
  });

  // remove import for stageDeBasketball
  content = content.replace(/import stageDeBasketball[^\n]+\n/g, '');

  fs.writeFileSync(filePath, content);
});

console.log('Images restored!');
