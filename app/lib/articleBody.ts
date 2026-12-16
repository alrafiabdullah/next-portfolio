import sanitize from "sanitize-html";

export function articleBody(source: string) {
  const sections: { id: string; title: string }[] = [];
  const html = sanitize(source, {
    allowedTags: [...sanitize.defaults.allowedTags, "img", "mark", "del", "sup", "sub"],
    allowedAttributes: {
      a: ["href", "title"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      figure: ["data-type"],
      code: ["class"],
      span: ["class"],
      ol: ["start"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan", "scope"],
      p: ["style"],
      h2: ["style"],
      h3: ["style"],
      aside: ["role"],
    },
    allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
    allowedClasses: { code: ["language-*"], span: ["hljs-*"] },
    allowedSchemes: ["http", "https", "mailto"],
    allowProtocolRelative: false,
    transformTags: { h1: "h2" },
  }).replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_, attrs, body) => {
    const title = plainText(body);
    const id = "section-" + (sections.length + 1);
    sections.push({ id, title });
    return `<h2 id="${id}"${attrs}>${body}</h2>`;
  });
  return { html, sections };
}
export function plainText(html: string) {
  return sanitize(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}
