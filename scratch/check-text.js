const fs = require('fs');
const glob = require('glob');
const babel = require('@babel/core');

const files = glob.sync('src/**/*.tsx');
let found = false;

files.forEach(file => {
  const code = fs.readFileSync(file, 'utf8');
  try {
    babel.transformSync(code, {
      filename: file,
      presets: ['@babel/preset-typescript', ['@babel/preset-react', { runtime: 'automatic' }]],
      plugins: [
        function({ types: t }) {
          return {
            visitor: {
              JSXText(path) {
                const text = path.node.value;
                if (text.trim().length > 0) {
                  let parent = path.parentPath;
                  let isText = false;
                  if (parent && parent.node.type === 'JSXElement') {
                     const name = parent.node.openingElement.name.name;
                     if (name === 'Text' || name === 'Icon') isText = true;
                  }
                  if (!isText) {
                     console.log(`Unwrapped text in ${file} at line ${path.node.loc.start.line}: "${text}"`);
                     found = true;
                  }
                }
              }
            }
          };
        }
      ]
    });
  } catch (e) {
    console.log(file, e.message);
  }
});
if (!found) console.log("No unwrapped JSXText found.");
