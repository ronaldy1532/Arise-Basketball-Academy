const fs = require('fs');
const path = require('path');

const directories = ['src', 'src/components'];
directories.forEach(dir => {
    const fullDir = path.join(__dirname, dir);
    if (!fs.existsSync(fullDir)) return;
    const files = fs.readdirSync(fullDir).filter(f => f.endsWith('.tsx'));
    files.forEach(file => {
        const filePath = path.join(fullDir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        let changed = false;
        
        const newContent = content.replace(/(\/images\/img_\d+\.jpeg)(?:\?v=\d+)?/g, '$1?v=2');
        if (newContent !== content) {
            content = newContent;
            changed = true;
        }

        const newContent2 = content.replace(/(\/images\/logo\.png)(?:\?v=\d+)?/g, '$1?v=2');
        if (newContent2 !== content) {
            content = newContent2;
            changed = true;
        }

        if (changed) {
            fs.writeFileSync(filePath, content);
        }
    });
});
console.log('Cache busters added.');
