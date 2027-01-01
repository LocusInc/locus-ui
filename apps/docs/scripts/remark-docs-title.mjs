import { createProcessor } from "@mdx-js/mdx";

function headingText(node) {
  if (node.type === "text" || node.type === "inlineCode") {
    return node.value;
  }

  return node.children?.map(headingText).join("") ?? "";
}

export default function remarkDocsTitle() {
  const processor = createProcessor();

  return (tree, file) => {
    const page = file.path?.replaceAll("\\", "/").split("/src/app/docs/").at(1);

    if (!page || !/(^|\/)page\.mdx?$/.test(page)) {
      return;
    }

    const heading = tree.children.find(
      (node) => node.type === "heading" && node.depth === 1,
    );
    const name = heading && headingText(heading).trim();

    if (!name) {
      return;
    }

    const product = page.startsWith("mail/") ? "Locus Mail" : "Locus UI";
    // The documentation index covers both products, and the product
    // introductions already use the product name as their heading.
    let suffix = product;

    if (!page.includes("/")) {
      suffix = "Locus";
    } else if (name === product) {
      suffix = "Documentation";
    }

    const metadata = { title: `${name} | ${suffix}` };
    const declaration = processor.parse(
      `export const metadata = ${JSON.stringify(metadata)};`,
    );

    tree.children.unshift(...declaration.children);
  };
}
