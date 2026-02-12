
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUT_DIR = path.join(__dirname, '../out');

function getAllHtmlFiles(dir: string, fileList: string[] = []) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            getAllHtmlFiles(filePath, fileList);
        } else {
            if (path.extname(file) === '.html') {
                fileList.push(filePath);
            }
        }
    });
    return fileList;
}

function fixPathsInHtml(filePath: string) {
    let content = fs.readFileSync(filePath, 'utf8');

    // Calculate depth relative to OUT_DIR
    const relativePath = path.relative(OUT_DIR, filePath);
    const depth = relativePath.split(path.sep).length - 1;

    // Even for depth 0 (index.html), it's good practice to set it if needed, 
    // but usually ./_next/ is fine. 
    // For depth > 0, we need ../_next/

    let prefix = './';
    if (depth > 0) {
        prefix = '../'.repeat(depth);
    }

    // Inject __webpack_public_path__ script at the very beginning of <head>
    // This ensures dynamic imports work correctly.
    // We set it to the _next folder location (or just prefix?)
    // Next.js resources are in _next/static/...
    // If we set public path to `prefix + "_next/"`, then webpack loads chunks from `${prefix}_next/`
    // Wait, webpack public path usually includes the _next/ prefix if it was built that way?
    // Next.js build usually expects /_next/ or ./_next/.
    // Let's set it to `${prefix}_next/` and see. 
    // Actually, usually Next.js appends `static/chunks/...` to the public path.
    // So if we set it to `../../_next/`, it should load `../../_next/static/chunks/...`. Correct.

    // Also inject __RELATIVE_PATH_PREFIX__ for our RelativeLink component to use.
    // This allows RelativeLink to know "how far up to root" without using usePathname.

    const publicPathScript = `<script>
      window.__webpack_public_path__ = "${prefix}_next/";
      window.__RELATIVE_PATH_PREFIX__ = "${prefix}";
    </script>`;

    // Insert after <head>
    content = content.replace('<head>', `<head>${publicPathScript}`);

    if (depth > 0) {
        // Fix existing script tags
        content = content.replace(/src="\.\/_next\//g, `src="${prefix}_next/`);
        content = content.replace(/href="\.\/_next\//g, `href="${prefix}_next/`);
        content = content.replace(/srcSet="\.\/_next\//g, `srcSet="${prefix}_next/`);

        // Fix embedded paths in Next.js runtime scripts (JSON strings)
        // This targets "path":"./_next/..." or similar patterns inside the scripts
        content = content.replace(/"\.\/_next\//g, `"${prefix}_next/`);
        // Also fix escaped quotes which are common in JSON-in-string data (self.__next_f.push)
        content = content.replace(/\\"\.\/_next\//g, `\\"${prefix}_next/`);

        // Fix absolute image paths (actually relative ./ which is broken in subdirs)
        // Be careful not to break navigation links or other ./ usages that are correct.
        // We mainly care about images.
        // Images likely have extensions like .jpg, .png, .jpeg, .svg
        // But simpler: just replace src="./" -> src="../"
        // This covers images and scripts.
        content = content.replace(/src="\.\//g, `src="${prefix}`);
        content = content.replace(/srcSet="\.\//g, `srcSet="${prefix}`);

        // For href, strictly fix _next only to avoid breaking links.
        // CSS is valid.
        // Preload is valid.
    }

    // Rewrite absolute hrefs (e.g. <a href="/about">) to relative paths
    content = content.replace(/href="(\/[^"]*)"/g, (match, p1) => {
        // Ignore _next paths as they are handled or special
        if (p1.startsWith('/_next')) return match;

        // Use prefix based on depth
        // If depth=1, prefix="../"
        // If depth=0, prefix="./"

        // p1 is like "/about" or "/profile.jpeg"
        const cleanPath = p1.slice(1); // "about"

        let targetPrefix = (depth === 0) ? './' : '../'.repeat(depth);

        // Split hash/query
        const [pathPart, ...rest] = cleanPath.split(/[?#]/);
        const suffix = cleanPath.slice(pathPart.length); // Restore hash/query part

        // If Root "/"
        if (!pathPart && !suffix) {
            return `href="${targetPrefix}index.html"`;
        }

        let newPath = targetPrefix + pathPart;

        // Check extension
        const hasExtension = pathPart.includes('.');
        if (!hasExtension && pathPart.length > 0) {
            // It's a directory link, append index.html
            if (!newPath.endsWith('/')) newPath += '/';
            newPath += 'index.html';
        } else if (pathPart.length === 0) {
            // Root link with suffix?
            newPath = targetPrefix + 'index.html';
        }

        console.log(`Rewrote link: ${p1} -> ${newPath}${suffix}`);
        return `href="${newPath}${suffix}"`;
    });

    console.log(`Fixing paths in ${filePath} (depth ${depth})`);
    fs.writeFileSync(filePath, content);
}

const htmlFiles = getAllHtmlFiles(OUT_DIR);
htmlFiles.forEach(file => fixPathsInHtml(file));

console.log('Fixed paths in ' + htmlFiles.length + ' HTML files.');
