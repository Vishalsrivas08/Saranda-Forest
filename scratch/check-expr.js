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
              JSXExpressionContainer(path) {
                const parent = path.parentPath;
                if (!parent) return;
                
                // If it's inside a prop, like style={...}, it's fine. We only care if it's a child of an element.
                if (parent.node.type !== 'JSXElement' && parent.node.type !== 'JSXFragment') return;

                // What is the parent tag?
                let isText = false;
                if (parent.node.type === 'JSXElement') {
                   const name = parent.node.openingElement.name.name;
                   if (name === 'Text' || name === 'Icon') isText = true;
                }

                if (!isText) {
                  // We found an expression {} as a child of a non-Text element!
                  // What is the expression?
                  const expr = path.node.expression;
                  if (t.isStringLiteral(expr) || t.isNumericLiteral(expr)) {
                    console.log(`Literal expression in ${file} at line ${path.node.loc.start.line}`);
                    found = true;
                  }
                  if (t.isLogicalExpression(expr)) {
                    // if it's a && expression, and the left side is a string/number...
                    // this is harder to statically analyze, but let's print ALL logical expressions
                    // console.log(`Logical expression inside non-Text in ${file} at line ${path.node.loc.start.line}`);
                  }
                  if (t.isIdentifier(expr)) {
                    // console.log(`Identifier expression inside non-Text in ${file} at line ${path.node.loc.start.line}`);
                  }
                  // Let's just print ALL expressions inside non-Text components to see!
                  const codeExcerpt = code.substring(path.node.start, path.node.end);
                  console.log(`Expr in ${file}:${path.node.loc.start.line}: ${codeExcerpt}`);
                  found = true;
                }
              }
            }
          };
        }
      ]
    });
  } catch (e) {
  }
});
