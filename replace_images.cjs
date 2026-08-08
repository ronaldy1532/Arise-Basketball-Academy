const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.tsx'));

let imgCounter = 1;
const numImages = 26;

files.forEach(file => {
  const filePath = path.join(srcDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  content = content.replace(/https:\/\/lh3\.googleusercontent\.com\/aida-public\/[^"'\\]+/g, () => {
    const replacement = `/images/real/img_${imgCounter}.jpeg`;
    imgCounter = (imgCounter % numImages) + 1;
    return replacement;
  });

  // Also replace any old AI generated local image imports if they exist (like stageDeBasketball)
  content = content.replace(/src=\{[a-zA-Z]+\}/g, (match) => {
      if (match.includes("stageDeBasketball")) {
          const replacement = `src="/images/real/img_${imgCounter}.jpeg"`;
          imgCounter = (imgCounter % numImages) + 1;
          return replacement;
      }
      return match;
  });
  
  fs.writeFileSync(filePath, content);
});

console.log('Images replaced!');
