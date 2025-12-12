/**
 * Post-install script to fix issues in @terra-money/react-base-components package:
 * 1. Hardcoded finder.terra.money URL -> use relative URLs
 * 2. Hardcoded assets.terra.money URL -> use assets.luncdash.com
 */

const fs = require('fs');
const path = require('path');

const files = [
  'node_modules/@terra-money/react-base-components/dist/react-base-components.esm.js',
  'node_modules/@terra-money/react-base-components/dist/react-base-components.cjs.development.js',
  'node_modules/@terra-money/react-base-components/dist/react-base-components.cjs.production.min.js'
];

const replacements = [
  // Fix hardcoded finder URL
  { from: "var FINDER = 'https://finder.terra.money';", to: "var FINDER = '';" },
  { from: 'var FINDER="https://finder.terra.money"', to: 'var FINDER=""' },
  { from: 'https://finder.terra.money', to: '' },
  // Fix hardcoded assets URL
  { from: "var TERRA_ASSETS = 'https://assets.terra.money';", to: "var TERRA_ASSETS = 'https://assets.luncdash.com';" },
  { from: 'var TERRA_ASSETS="https://assets.terra.money"', to: 'var TERRA_ASSETS="https://assets.luncdash.com"' },
  { from: 'https://assets.terra.money', to: 'https://assets.luncdash.com' }
];

files.forEach(filePath => {
  const fullPath = path.join(__dirname, '..', filePath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`Skipping ${filePath} (not found)`);
    return;
  }
  
  let content = fs.readFileSync(fullPath, 'utf8');
  let modified = false;
  
  replacements.forEach(({ from, to }) => {
    if (content.includes(from)) {
      content = content.replace(new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), to);
      modified = true;
    }
  });
  
  if (modified) {
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`Fixed URLs in ${filePath}`);
  }
});

console.log('URL fix complete');
