import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = 'src';
const STYLE_FILE = /\.(s?css)$/;
const SCRIPT_FILE = /\.tsx?$/;
const ALLOWED_FILES = new Set([
    'src/core/theme.ts',
    'src/core/styles/globals.css'
]);
const KEYWORDS = [
    'white',
    'black',
    'red',
    'green',
    'blue',
    'yellow',
    'orange',
    'purple',
    'gray',
    'grey',
    'pink',
    'transparent'
];
const RAW_COLOR = new RegExp(
    `#[0-9a-f]{3,8}\\b|\\b(rgba?|hsla?)\\(|:\\s*(${KEYWORDS.join(
        '|'
    )})\\b|\\s(${KEYWORDS.join('|')})(?=\\s*[;,)])`,
    'i'
);
const INLINE_STYLE_COLOR =
    /\b(color|background(color)?|border(\w*color)?|outline(color)?|fill|stroke)['"]?\s*[:=]\s*\{?['"`](?!var\()[^'"`]+['"`]/i;

const walk = (dir) =>
    readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        return statSync(path).isDirectory() ? walk(path) : [path];
    });

const problems = [];
for (const path of walk(ROOT)) {
    const file = relative('.', path);
    if (ALLOWED_FILES.has(file)) continue;
    const isStyle = STYLE_FILE.test(file);
    if (!isStyle && !SCRIPT_FILE.test(file)) continue;
    let inStyleObject = false;
    readFileSync(path, 'utf8')
        .split('\n')
        .forEach((line, index) => {
            const code = line.replace(/(^|\s)\/\/.*$|\/\*.*?\*\//g, '$1');
            const opensStyle = /style=\{\{/.test(code);
            const hit = isStyle
                ? RAW_COLOR.test(code)
                : (opensStyle || inStyleObject) &&
                  INLINE_STYLE_COLOR.test(code);
            if (hit) problems.push(`${file}:${index + 1}: ${line.trim()}`);
            if (!isStyle) {
                const closesStyle = /\}\}/.test(
                    opensStyle ? code.split(/style=\{\{/)[1] : code
                );
                inStyleObject = (opensStyle || inStyleObject) && !closesStyle;
            }
        });
}

if (problems.length > 0) {
    console.error(problems.map((problem) => `✖ ${problem}`).join('\n'));
    console.error(
        'Raw colors are not allowed. Use a theme variable (AGENTS.md → Styling: no raw colors).'
    );
    process.exit(1);
}
