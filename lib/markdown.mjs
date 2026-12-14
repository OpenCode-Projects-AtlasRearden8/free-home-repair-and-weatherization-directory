const HTML_ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => HTML_ESCAPES[character]);
}

export function slugify(value) {
  const slug = String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "section";
}

function renderInline(raw) {
  let output = escapeHtml(raw);
  output = output.replace(/`([^`]+)`/g, "<code>$1</code>");
  output = output.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
    const decoded = href.replace(/&amp;/g, "&");
    const isExternal = /^(https?:\/\/|mailto:|tel:)/.test(decoded);
    let target = decoded.endsWith(".md") ? `${decoded.slice(0, -3)}.html` : decoded;
    if (target.startsWith("../site/")) {
      target = `../${target.slice("../site/".length)}`;
    }
    const attributes = isExternal ? ' rel="noopener noreferrer"' : "";
    return `<a href="${escapeHtml(target)}"${attributes}>${label}</a>`;
  });
  return output;
}

function renderCheckboxItem(item) {
  const match = item.match(/^\[([ xX])\]\s+(.*)$/);
  if (!match) {
    return null;
  }
  const checked = match[1].toLowerCase() === "x";
  return `<span class="check-box${checked ? " check-box-checked" : ""}" aria-hidden="true"></span>${renderInline(match[2])}`;
}

export function renderMarkdown(markdown) {
  const lines = String(markdown).replace(/\r\n?/g, "\n").split("\n");
  const html = [];
  const usedIds = new Map();
  let index = 0;
  let paragraph = [];
  let list = null;
  let quote = [];

  const nextId = (text) => {
    const base = slugify(text);
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list) {
      const tag = list.type;
      html.push(`<${tag}>`);
      for (const item of list.items) {
        html.push(`<li>${item}</li>`);
      }
      html.push(`</${tag}>`);
      list = null;
    }
  };

  const flushQuote = () => {
    if (quote.length > 0) {
      html.push(`<blockquote><p>${renderInline(quote.join(" "))}</p></blockquote>`);
      quote = [];
    }
  };

  const flushAll = () => {
    flushParagraph();
    flushList();
    flushQuote();
  };

  while (index < lines.length) {
    const line = lines[index];

    if (/^```/.test(line)) {
      flushAll();
      const language = line.replace(/^```/, "").trim();
      const code = [];
      index += 1;
      while (index < lines.length && !/^```/.test(lines[index])) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      const className = language ? ` class="language-${escapeHtml(language)}"` : "";
      html.push(`<pre><code${className}>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    if (line.trim() === "") {
      flushAll();
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushAll();
      const level = heading[1].length;
      const text = heading[2].trim();
      html.push(`<h${level} id="${nextId(text)}">${renderInline(text)}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^\s*(---+|___+|\*\*\*+)\s*$/.test(line)) {
      flushAll();
      html.push("<hr>");
      index += 1;
      continue;
    }

    const quoteLine = line.match(/^>\s?(.*)$/);
    if (quoteLine) {
      flushParagraph();
      flushList();
      quote.push(quoteLine[1]);
      index += 1;
      continue;
    }

    const unordered = line.match(/^\s*[-*]\s+(.+)$/);
    const ordered = line.match(/^\s*\d+\.\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph();
      flushQuote();
      const type = unordered ? "ul" : "ol";
      if (list && list.type !== type) {
        flushList();
      }
      if (!list) {
        list = { type, items: [] };
      }
      const rawItem = (unordered || ordered)[1];
      const checkbox = renderCheckboxItem(rawItem);
      list.items.push(checkbox === null ? renderInline(rawItem) : checkbox);
      index += 1;
      continue;
    }

    if (list && /^\s{2,}\S/.test(line)) {
      const continuation = line.trim();
      const lastIndex = list.items.length - 1;
      list.items[lastIndex] = `${list.items[lastIndex]} ${renderInline(continuation)}`;
      index += 1;
      continue;
    }

    if (list) {
      flushList();
    }
    if (quote.length > 0) {
      flushQuote();
    }
    paragraph.push(line.trim());
    index += 1;
  }

  flushAll();
  return html.join("\n");
}

export function extractTitle(markdown) {
  const match = String(markdown).match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : "Untitled guide";
}
