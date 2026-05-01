const fs = require('fs');
const path = require('path');

const uiDir = path.join(__dirname, 'src', 'components', 'ui');
const files = fs.readdirSync(uiDir);

files.forEach(file => {
  const filePath = path.join(uiDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  // Remove version numbers from imports like @radix-ui/react-tabs@1.1.3 -> @radix-ui/react-tabs
  const updated = content.replace(/(@?[\w-]+(?:\/[\w-]+)?)@[\d]+\.[\d]+\.[\d]+/g, '$1');
  if (updated !== content) {
    fs.writeFileSync(filePath, updated, 'utf8');
    console.log('Fixed: ' + file);
  }
});

console.log('Done!');
