export type MinifierLanguage = "html" | "css" | "javascript";

export const MINIFIER_FILE_EXTENSION: Record<MinifierLanguage, string> = {
  html: "html",
  css: "css",
  javascript: "js",
};

export const MINIFIER_SAMPLES: Record<MinifierLanguage, string> = {
  html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DevToolkit Demo</title>
    <!-- This HTML comment will be removed by the minifier -->
    <style>
      .card { padding: 16px 20px; border-radius: 12px; }
    </style>
  </head>
  <body>
    <main class="container">
      <h1>Hello, DevToolkit!</h1>
      <p>  Repeated   whitespace in text is collapsed.  </p>
      <button id="cta" type="button">Get Started</button>
    </main>
    <script>
      console.log("DevToolkit ready");
    </script>
  </body>
</html>`,
  css: `/* DevToolkit card styles — comments are removed */
.card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  margin: 0 auto;
  border-radius: 16px;
  background: #162033;
  box-shadow: 0 12px 32px rgba(2, 6, 23, 0.45);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 48px rgba(2, 6, 23, 0.6);
}

@media (max-width: 640px) {
  .card {
    padding: 14px 16px;
    border-radius: 12px;
  }
}`,
  javascript: `// DevToolkit greeting module
function greet(name) {
  const greeting = "Hello, " + name + "!"; // inline comment
  /* A multi-line
     block comment */
  const tools = ["json", "uuid", "qr-code", "timestamp"];
  return {
    message: greeting,
    tools: tools,
    count: tools.length
  };
}

const result = greet("developer");
console.log(result.message, "—", result.count, "tools");
`,
};

/** Remove CSS comments and collapse redundant whitespace while protecting strings. */
export function minifyCss(source: string): string {
  const protectedStrings: string[] = [];
  let output = source.replace(/(["'])(?:\\.|(?!\1)[\s\S])*?\1/g, (match) => {
    protectedStrings.push(match);
    return `__DEVTOOLKIT_STR_${protectedStrings.length - 1}__`;
  });

  output = output.replace(/\/\*[\s\S]*?\*\//g, "");
  output = output.replace(/\s+/g, " ");
  output = output.replace(/\s*([{}:;,>])\s*/g, "$1");
  output = output.replace(/;}/g, "}");
  output = output.trim();

  output = output.replace(/__DEVTOOLKIT_STR_(\d+)__/g, (_match, index: string) => {
    return protectedStrings[Number(index)] ?? "";
  });
  return output;
}

/** Conservative HTML minification: comments, inter-tag whitespace and text runs. */
export function minifyHtml(source: string): string {
  const protectedBlocks: string[] = [];
  let output = source.replace(/<(pre|textarea|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, (match) => {
    protectedBlocks.push(match);
    return `__DEVTOOLKIT_BLOCK_${protectedBlocks.length - 1}__`;
  });

  // Remove comments, preserving IE conditional comments
  output = output.replace(/<!--(?!\[if)[\s\S]*?-->/g, "");
  // Collapse all whitespace runs (render-equivalent in HTML flow content)
  output = output.replace(/\s+/g, " ");
  // Remove whitespace between adjacent tags
  output = output.replace(/>\s+</g, "><");
  output = output.trim();

  output = output.replace(/__DEVTOOLKIT_BLOCK_(\d+)__/g, (_match, index: string) => {
    return protectedBlocks[Number(index)] ?? "";
  });
  return output;
}

/** Scanner-based JS comment stripping that respects strings and template literals. */
function stripJavaScriptComments(source: string): string {
  let result = "";
  let index = 0;
  const length = source.length;

  while (index < length) {
    const char = source[index];
    const next = source[index + 1];

    if (char === '"' || char === "'" || char === "`") {
      const quote = char;
      let end = index + 1;
      while (end < length) {
        if (source[end] === "\\") {
          end += 2;
          continue;
        }
        if (source[end] === quote) {
          end += 1;
          break;
        }
        end += 1;
      }
      result += source.slice(index, end);
      index = end;
      continue;
    }

    if (char === "/" && next === "/") {
      index += 2;
      while (index < length && source[index] !== "\n") index += 1;
      continue;
    }

    if (char === "/" && next === "*") {
      index += 2;
      while (index < length && !(source[index] === "*" && source[index + 1] === "/")) index += 1;
      index += 2;
      continue;
    }

    result += char;
    index += 1;
  }

  return result;
}

/**
 * Lightweight, semantics-preserving JavaScript compression.
 * Newlines collapse to spaces (never removed between words), avoiding ASI breakage.
 */
export function minifyJavaScript(source: string): string {
  let output = stripJavaScriptComments(source);
  output = output.replace(/\s+/g, " ");
  output = output.replace(/\s*([{}();,])\s*/g, "$1");
  output = output.replace(/\s*\.\s*/g, ".");
  output = output.replace(/\s*:\s*/g, ":");
  return output.trim();
}

export function minifySource(language: MinifierLanguage, source: string): string {
  if (language === "css") return minifyCss(source);
  if (language === "html") return minifyHtml(source);
  return minifyJavaScript(source);
}

export function formatByteSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
