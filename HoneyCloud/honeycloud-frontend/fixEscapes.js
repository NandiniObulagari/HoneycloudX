const fs = require('fs');
const path = require('path');

function fixQuotes(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      fixQuotes(fullPath);
    } else if (fullPath.endsWith('.js') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('\\\"')) {
        content = content.replace(/\\\"/g, '\"');
        fs.writeFileSync(fullPath, content);
        console.log('Fixed', fullPath);
      }
      if (content.includes('\\n')) {
          content = content.replace(/\\n/g, '\\n');
          // Actually if it's \\n it should just be \n
          content = content.replace(/\\\\n/g, '\\n'); 
          fs.writeFileSync(fullPath, content);
      }
    }
  }
}

fixQuotes(path.join(__dirname, 'src'));
