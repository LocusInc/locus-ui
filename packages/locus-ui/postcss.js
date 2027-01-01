const postcss = require("postcss");

const customClass = /^\.lcs-[a-z-]+$/;

const breakpoints = [
  ["initial", "0px"],
  ["xs", "520px"],
  ["sm", "768px"],
  ["md", "1024px"],
  ["lg", "1280px"],
  ["xl", "1640px"],
];

module.exports = (opts = {}) => {
  return {
    postcssPlugin: "postcss-breakpoint-data-attrs",

    Once(root) {
      const responsiveRules = [];

      // Find all @breakpoints at-rules and process them
      root.walkAtRules("breakpoints", (atRule) => {
        // Clone and insert all children before the at-rule, tracking responsive rules
        atRule.nodes.forEach((node) => {
          const clonedNode = node.clone();

          atRule.before(clonedNode);

          // Custom values use a class and CSS variable with matching breakpoint suffixes.
          if (clonedNode.type === "rule") {
            const hasDataAttr = clonedNode.selector.match(
              /\[data-(?!theme-)([a-z-]+)="([^"]+)"\]/
            );

            if (hasDataAttr || customClass.test(clonedNode.selector)) {
              responsiveRules.push(clonedNode);
            }
          }
        });

        // Remove the @breakpoints wrapper
        atRule.remove();
      });

      // If no rules to process, exit early
      if (responsiveRules.length === 0) {
        return;
      }

      // Generate breakpoint-specific versions for value selectors
      let lastInsertedRule = responsiveRules[responsiveRules.length - 1];

      breakpoints.forEach(([breakpoint, width]) => {
        responsiveRules.forEach((rule) => {
          // Create a new selector with the breakpoint suffix
          const custom = customClass.test(rule.selector);
          const newSelector = custom ? `${rule.selector}-${breakpoint}` : rule.selector.replace(
            /\[data-(?!theme-)([a-z-]+)="([^"]+)"\]/g,
            `[data-$1-${breakpoint}="$2"]`
          );

          // Create a cloned rule with new selector
          const mediaRule = rule.clone({
            selector: newSelector,
          });

          if (custom) {
            mediaRule.walkDecls((decl) => {
              decl.value = decl.value.replace(/var\((--custom-[\w-]+)\)/g, `var($1-${breakpoint})`);
            });
          }

          // Create @media at-rule with min-width
          const mediaAtRule = postcss.atRule({
            name: "media",
            params: `(min-width: ${width})`,
          });

          mediaAtRule.append(mediaRule);

          // Insert after the last inserted rule to maintain order
          lastInsertedRule.after(mediaAtRule);
          lastInsertedRule = mediaAtRule;
        });
      });
    },
  };
};

module.exports.postcss = true;
