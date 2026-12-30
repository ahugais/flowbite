import {
    mkdirSync,
    readFileSync,
    readdirSync,
    watch,
    writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

const directories = ['components', 'forms', 'plugins', 'typography'].map(
    (group) => join('content', group)
);

// Use the original snippets. Rendered previews HTML-escape arbitrary variants.
function collectClasses(source, classes) {
    const snippets = source.matchAll(
        /\{\{<\s*(example|code)\b.*?>\}\}(.*?)\{\{<\s*\/\1\s*>\}\}/gs
    );
    for (const [, , markup] of snippets) {
        // Include data-*-classes used by tabs and accordions, too.
        const attributes = markup.matchAll(
            /\bclass(?:es)?\s*=\s*(["'])(.*?)\1/gs
        );
        for (const [, , value] of attributes) {
            for (const name of value.split(/\s+/)) {
                // Example images belong to the site hosting the example.
                if (name && !/url\(/i.test(name)) classes.add(name);
            }
        }
    }
}

function writeClasses() {
    // A direct @source for this root file makes Tailwind watch the entire repo.
    const classes = new Set(
        readFileSync('safelist.txt', 'utf8').trim().split(/\s+/)
    );
    for (const directory of directories) {
        for (const file of readdirSync(directory)) {
            if (!file.endsWith('.md')) continue;
            collectClasses(
                readFileSync(join(directory, file), 'utf8'),
                classes
            );
        }
    }
    writeFileSync(
        'build/css/component-classes.txt',
        [...classes].sort().join('\n')
    );
}

mkdirSync('build/css', { recursive: true });
writeClasses();
if (process.argv.includes('--watch')) {
    for (const source of [...directories, 'safelist.txt'])
        watch(source, writeClasses);
}
