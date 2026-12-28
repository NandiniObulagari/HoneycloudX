const fs = require('fs');
const path = require('path');

function fixFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    // Simple naive unescape backslashes in quotes
    let fixedContent = content.replace(/\\\"/g, '\"');
    fs.writeFileSync(filePath, fixedContent, 'utf8');
    console.log(`Fixed ${filePath}`);
  } catch (err) {
    console.warn(`Could not fix ${filePath}: ${err.message}`);
  }
}

fixFile(path.join(__dirname, 'src/components/InteractiveNode.js'));
fixFile(path.join(__dirname, 'src/components/DataFlowLine.js'));
fixFile(path.join(__dirname, 'src/scenes/sceneData.js'));
fixFile(path.join(__dirname, 'src/App.js'));
fixFile(path.join(__dirname, 'src/App.css'));
