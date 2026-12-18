import { readFile,  writeFile, mkdir } from "node:fs/promises";
import { build } from "esbuild";
import { minify } from "terser";

const meta = JSON.parse(await readFile("./package.json", "utf8"));
const banner = `// ==UserScript==
// @name         OWOT Text Signatures
// @namespace    https://ourworldoftext.com/
// @version      ${meta.version}
// @description  ${meta.description}
// @author       ${meta.author}
// @match        http*://ourworldoftext.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=ourworldoftext.com
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// ==/UserScript==`;

const result = await build({
    entryPoints: ["index.js"],
    outfile: "dist/main.user.js",
    write: false,
    bundle: true,
	//minify: true,
    minify: false,
    banner: {
        js: banner,
    },
	loader: {
		".html": "text"
	},
    define: {
        "VERSION": `"${meta.version}"`,
        "REPOSITORY_AUTHOR": `"${meta.author}"`,
        "REPOSITORY_NAME": `"${meta.name}"`,
        "REPOSITORY_BRANCH": `"main"`
    },
	platform: "browser",
	target: ["es2020", "chrome58", "edge16", "firefox57", "safari11"]
});

const minified = await minify(result.outputFiles[0].text, {
  compress: true,
  mangle: true,
  format: { comments: "all" },
});

await mkdir("dist", { recursive: true });
//await writeFile("dist/main.user.js", minified.code ?? "");
await writeFile("dist/main.user.js", result.outputFiles[0].text ?? "");