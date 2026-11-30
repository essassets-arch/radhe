const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const src = path.join(rootDir, 'logo.png');

if (!fs.existsSync(src)) {
  console.error('Source logo.png not found at:', src);
  process.exit(1);
}

const logoBuffer = fs.readFileSync(src);

const destinations = [
  path.join(rootDir, 'public', 'logo.png'),
  path.join(rootDir, 'public', 'favicon.ico'),
  path.join(rootDir, 'public', 'icon.png'),
  path.join(rootDir, 'public', 'icon-light-32x32.png'),
  path.join(rootDir, 'public', 'icon-dark-32x32.png'),
  path.join(rootDir, 'public', 'apple-icon.png'),
  path.join(rootDir, 'public', 'images', 'logo.png'),
  path.join(rootDir, 'public', 'images', 'radhe-logo.png'),
  path.join(rootDir, 'app', 'icon.png'),
  path.join(rootDir, 'app', 'apple-icon.png'),
  path.join(rootDir, 'app', 'favicon.ico'),
];

destinations.forEach((dst) => {
  const dir = path.dirname(dst);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.copyFileSync(src, dst);
  console.log('✓ Copied to:', path.relative(rootDir, dst));
});

// Create SVG version with embedded base64 PNG so SVG-preferred browsers also display the logo
const b64 = logoBuffer.toString('base64');
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 868 702" width="868" height="702">
  <image width="868" height="702" href="data:image/png;base64,${b64}"/>
</svg>`;
fs.writeFileSync(path.join(rootDir, 'public', 'icon.svg'), svgContent, 'utf8');
console.log('✓ Generated public/icon.svg with embedded Radhe logo');
