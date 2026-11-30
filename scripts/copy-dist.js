const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'out');
const distDir = path.join(__dirname, '..', 'dist');

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

try {
  if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
  }

  if (fs.existsSync(outDir)) {
    fs.cpSync(outDir, distDir, { recursive: true });
    console.log('✓ Copied "out" build to "dist" directory.');

    // Post-process files in dist to make all paths fully portable (relative)
    const allFiles = getAllFiles(distDir);
    let modifiedCount = 0;

    allFiles.forEach((filePath) => {
      const ext = path.extname(filePath).toLowerCase();
      if (['.html', '.js', '.css', '.txt'].includes(ext)) {
        let content = fs.readFileSync(filePath, 'utf8');
        const original = content;

        if (ext === '.html') {
          // HTML tags and attributes
          content = content.replace(/(href|src)=["']\/_next\//g, '$1="./_next/');
          content = content.replace(/(href|src)=["']\/images\//g, '$1="./images/');
          content = content.replace(/(href|src)=["']\/icon/g, '$1="./icon');
          content = content.replace(/(href|src)=["']\/apple-icon/g, '$1="./apple-icon');
          content = content.replace(/(href|src)=["']\/logo\.png/g, '$1="./logo.png');
          content = content.replace(/(href|src)=["']\/favicon\.ico/g, '$1="./favicon.ico');
          content = content.replace(/(href|src)=["']\/placeholder/g, '$1="./placeholder');
          // Inlined flight data & JSON
          content = content.replace(/"\/_next\//g, '"./_next/');
          content = content.replace(/\\"\/_next\//g, '\\"./_next/');
          content = content.replace(/"\/images\//g, '"./images/');
          content = content.replace(/\\"\/images\//g, '\\"./images/');
          content = content.replace(/"\/logo\.png/g, '"./logo.png');
          content = content.replace(/\\"\/logo\.png/g, '\\"./logo.png');
        } else if (ext === '.js') {
          // Inside client JavaScript bundles
          content = content.replace(/"\/_next\/static\//g, '"./_next/static/');
          content = content.replace(/"\/images\//g, '"./images/');
          content = content.replace(/\\"\/images\//g, '\\"./images/');
          content = content.replace(/"\/logo\.png/g, '"./logo.png');
          content = content.replace(/\\"\/logo\.png/g, '\\"./logo.png');
        } else if (ext === '.txt') {
          content = content.replace(/"\/_next\//g, '"./_next/');
          content = content.replace(/"\/images\//g, '"./images/');
          content = content.replace(/"\/logo\.png/g, '"./logo.png');
        }

        if (content !== original) {
          fs.writeFileSync(filePath, content, 'utf8');
          modifiedCount++;
        }
      }
    });

    console.log(`✓ Sanitized ${modifiedCount} file(s) for portable relative paths (works in Live Server, file://, and subfolders).`);
    console.log('✓ Successfully created dist folder!');
  } else {
    console.error('Error: "out" folder was not found to copy to "dist".');
    process.exit(1);
  }
} catch (err) {
  console.error('Error copying build to dist:', err);
  process.exit(1);
}

