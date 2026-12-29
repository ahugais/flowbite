// Publish the same public documentation in the repository and the Hugo site.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.argv[2] || '_gh_pages';
for (const name of ['llms.txt', 'llms-full.txt']) {
    const text = readFileSync(join(output, name), 'utf8');
    if (!text.startsWith('# Flowbite\n') || !text.includes('strictly forbidden') ||
        /\{\{[<%]|\uFFFD/.test(text)) {
        throw new Error('Review generated ' + name + ' before publishing.');
    }
    writeFileSync(name, text);
}
