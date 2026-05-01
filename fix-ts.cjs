const fs = require('fs');
const path = require('path');

function getAllJsxFiles(dir) {
  let files = [];
  fs.readdirSync(dir).forEach(file => {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) {
      files = files.concat(getAllJsxFiles(full));
    } else if (file.endsWith('.jsx')) {
      files.push(full);
    }
  });
  return files;
}

const srcDir = path.join(__dirname, 'src');
const files = getAllJsxFiles(srcDir);

files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;

  // Remove TypeScript type annotations from function parameters like (param: Type)
  content = content.replace(/\(([^)]*)\)/g, (match) => {
    return match.replace(/(\w+)\s*:\s*[\w<>\[\]|&\s]+(?=[,)])/g, '$1');
  });

  // Remove useState<Type>( -> useState(
  content = content.replace(/useState<[^>]+>/g, 'useState');

  // Remove other generic type annotations like <Type>
  content = content.replace(/\bas\s+\w+/g, '');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Fixed: ' + path.relative(__dirname, filePath));
  }
});

console.log('All done!');
