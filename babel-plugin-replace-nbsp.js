module.exports = function () {
  return {
    visitor: {
      JSXText(path) {
        if (path.node.value) {
          // Replace non-breaking spaces (\u00A0) with standard spaces.
          // This prevents React Native from crashing with "Text strings must be rendered within a <Text> component"
          // due to accidental invisible characters between JSX tags.
          const originalValue = path.node.value;
          const newValue = originalValue.replace(/\u00A0/g, ' ');
          if (originalValue !== newValue) {
            path.node.value = newValue;
          }
        }
      },
      StringLiteral(path) {
        // Also strip from string literals used inside JSX expressions like {"\u00A0"} if they are just whitespace
        if (path.parent.type === 'JSXExpressionContainer' && typeof path.node.value === 'string') {
          if (path.node.value.replace(/\u00A0/g, ' ').trim() === '') {
             path.node.value = '';
          }
        }
      }
    },
  };
};
