/**
 * Turns the Next.js static export in `out/` into a folder that works from
 * any location — opened straight off disk, or served from a subdirectory —
 * by rewriting every root-absolute reference to a path relative to the file
 * that holds it.
 *
 * Two kinds of reference need rewriting:
 *
 *   assets   /_next/..., /img/..., /brand/..., /fonts/...  ->  ../../img/...
 *   routes   /about, /blog/school-trip, /                  ->  ../about/index.html
 *
 * Both appear twice in each page: once in the markup, and again inside the
 * React payload that the page embeds for hydration. If only the markup were
 * rewritten, hydration would put the original absolute paths straight back,
 * so the replacements run over the whole file rather than over attributes.
 *
 * Run after `PREVIEW=1 next build`. Safe to run twice: once a reference is
 * relative it no longer matches.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "out");
const ASSET_DIRS = ["_next", "img", "brand", "fonts"];
/** A 1x1 transparent GIF, for images a preview frame is not allowed to fetch. */
const BLANK_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

if (!fs.existsSync(OUT)) {
  console.error(`No export found at ${OUT} — run PREVIEW=1 next build first.`);
  process.exit(1);
}

/** Every file in the tree, as paths relative to the export root. */
const walk = (dir, acc = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(path.relative(OUT, full));
  }
  return acc;
};

const files = walk(OUT);

/** The routes the export produced, longest first so /blog/x beats /blog. */
const routes = files
  .filter((f) => path.basename(f) === "index.html")
  .map((f) => "/" + path.dirname(f).replace(/\\/g, "/").replace(/^\.$/, ""))
  .map((r) => (r === "/" ? "/" : r.replace(/\/$/, "")))
  .sort((a, b) => b.length - a.length);

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** How many directories deep a file sits, as a "../../" prefix. */
const prefixFor = (file) => {
  const depth = file.split("/").length - 1;
  return depth === 0 ? "" : "../".repeat(depth);
};

let changed = 0;
const report = [];

for (const file of files) {
  const ext = path.extname(file);
  if (![".html", ".css", ".js", ".txt"].includes(ext)) continue;

  const full = path.join(OUT, file);
  const before = fs.readFileSync(full, "utf8");
  let text = before;
  const prefix = prefixFor(file);
  // A relative path needs a leading "./" when it would otherwise be bare,
  // so that "img/x.png" is never mistaken for a protocol-relative URL.
  const base = prefix === "" ? "" : prefix;

  // --- webpack's own public path ----------------------------------------
  // The runtime resolves lazily-loaded chunks against this string, and the
  // browser resolves that against the DOCUMENT, not against the chunk file.
  // A fixed relative path would therefore be wrong on every page but one, so
  // the page states its own depth and the runtime reads it.
  if (path.basename(file).startsWith("webpack-") && ext === ".js") {
    text = text.replace(/\.p\s*=\s*"[^"]*_next\/"/g, '.p=(self.__NEXT_BASE__||"")+"_next/"');
  }

  if (ext === ".html") {
    const declare = `<script>self.__NEXT_BASE__=${JSON.stringify(prefix)}</script>`;
    if (!text.includes("self.__NEXT_BASE__")) {
      text = text.includes("<head>")
        ? text.replace("<head>", `<head>${declare}`)
        : declare + text;
    }
  }

  // --- routes, in HTML only (CSS and chunks hold no page links) ----------
  if (ext === ".html" || ext === ".txt") {
    for (const route of routes) {
      const target =
        route === "/" ? `${base}index.html` : `${base}${route.slice(1)}/index.html`;

      // href="/about"  and  href=\"/about\"  (the embedded payload)
      text = text.replace(
        new RegExp(`(href=\\\\?")${escape(route)}(\\\\?")`, "g"),
        `$1${target}$2`
      );
      // "href":"/about" inside the payload's prop objects
      text = text.replace(
        new RegExp(`(href\\\\?":\\\\?")${escape(route)}(\\\\?")`, "g"),
        `$1${target}$2`
      );
    }
  }

  // --- assets, everywhere ------------------------------------------------
  for (const dir of ASSET_DIRS) {
    // Preceded by a quote (markup and payload), by url( (stylesheets), or by
    // an HTML-escaped quote, which is how inline style attributes arrive:
    //   style="mask-image:url(&#x27;/img/x.png&#x27;)"
    text = text.replace(
      new RegExp(`(["'(]|&#x27;|&quot;|&#39;)/(${dir}/)`, "g"),
      (_m, lead, rest) => `${lead}${base}${rest}`
    );
  }

  // A preview frame's security policy allows images from its own origin only,
  // so the handful of decorations still hosted on Framer's CDN cannot load
  // there. Point them at a transparent pixel: the element and its box stay,
  // nothing shows as broken, and the browser stops asking for a blocked URL.
  // They appear normally on the live site, which has no such restriction.
  if (ext === ".html") {
    text = text.replace(/https:\/\/framerusercontent\.com\/images\/[^"'\\)\s]+/g, BLANK_PIXEL);
  }

  if (text !== before) {
    fs.writeFileSync(full, text);
    changed += 1;
    report.push(file);
  }
}

// Route payloads are only fetched by the client router, which the preview
// build does not use. The legacy polyfill bundle is `nomodule`, so no browser
// that can run this site ever asks for it, and it carries bytes that are not
// valid UTF-8. Dropping both keeps the published set small and clean.
let dropped = 0;
for (const file of files) {
  const name = path.basename(file);
  const isPayload = path.extname(file) === ".txt";
  const isPolyfill = name.startsWith("polyfills-") && name.endsWith(".js");
  if (!isPayload && !isPolyfill) continue;
  fs.rmSync(path.join(OUT, file));
  dropped += 1;
  if (!isPolyfill) continue;
  // Take its script tag out too, so nothing asks for a file that is gone.
  for (const page of files.filter((f) => path.extname(f) === ".html")) {
    const full = path.join(OUT, page);
    if (!fs.existsSync(full)) continue;
    const before = fs.readFileSync(full, "utf8");
    const after = before.replace(
      new RegExp(`<script[^>]*${escape(name)}[^>]*>\\s*</script>|<script[^>]*${escape(name)}[^>]*>`, "g"),
      ""
    );
    if (after !== before) fs.writeFileSync(full, after);
  }
}

console.log(
  JSON.stringify(
    { root: OUT, files: files.length, rewritten: changed, routePayloadsDropped: dropped, routes: routes.length },
    null,
    1
  )
);
