import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { bindCatalogMenu, bindDocsTechnology } from '../static/navigation/catalog.js';

function setup(t, { shared = false, preference } = {}) {
    const path = shared ? '/docs/typography/text-decoration/' : '/docs/react/components/buttons/';
    const navbar = `
        <details id="docs-version-menu" class="docs-picker" name="docs-technology">
            <summary aria-label="Documentation version: v5.0.0">v5.0.0</summary>
            <div>
                <a href="${path}" aria-current="page">v5.0.0</a>
                <a href="https://v4.flowbite.com/docs/components/buttons/">v4.0.2</a>
                <a data-version-fallback href="https://v3.flowbite.com/docs/getting-started/introduction/">v3.1.2</a>
            </div>
        </details>`;
    const content = shared ? `
        <a data-sidebar-item href="/docs/components/buttons/?ref=intro#default-button">Buttons</a>
        <a href="/docs/getting-started/introduction/">Introduction</a>
        <a href="/docs/ai-tools/codex/">Codex</a>
        <a href="/docs/react/components/buttons/">React buttons</a>
    ` : `
        <div id="introContent"><h1>React Buttons</h1></div>
        <template id="example-technology">
            <details class="docs-picker docs-technology" name="docs-technology">
                <summary><span>React</span></summary>
                <div>
                    <details class="docs-versions">
                        <summary>Tailwind CSS</summary>
                        <div><div>
                            <a data-tech="v5" href="/docs/components/buttons/">Flowbite v5</a>
                            <a data-tech="v3" href="https://v3.flowbite.com/docs/components/buttons/">Flowbite v3</a>
                        </div></div>
                    </details>
                    <a data-tech="react" aria-current="page" href="/docs/react/components/buttons/">React</a>
                </div>
            </details>
        </template>
        <h2><span id="default-button"></span>Default</h2>
        <p>Example with an introduction</p>
        <div class="code-example"><div class="docs-preview-toolbar"><div></div></div></div>
        <div class="code-example"><div class="docs-preview-toolbar"><div></div></div></div>
    `;
    const dom = new JSDOM(navbar + content, { url: 'https://flowbite.com' + path });
    const { window } = dom;
    const { document, location } = window;
    Object.assign(globalThis, { document, location, window });
    t.after(() => {
        window.close();
        delete globalThis.window;
        delete globalThis.location;
        delete globalThis.document;
    });

    if (preference) window.sessionStorage.setItem('flowbite-docs-technology', preference);
    bindDocsTechnology();
    const [first, second] = document.querySelectorAll('.docs-preview-toolbar .docs-technology');
    return { first, second, navbar: document.getElementById('docs-version-menu'), window, document, location };
}

test('the navbar only switches versions and preserves the section except for fallback links', (t) => {
    const { navbar, first, window, document, location } = setup(t, { preference: 'v5' });
    const trigger = navbar.querySelector('summary');
    assert.equal(window.sessionStorage.getItem('flowbite-docs-technology'), 'react');
    location.hash = 'button-sizes';
    window.dispatchEvent(new window.Event('hashchange'));
    const [current, previous, fallback] = navbar.querySelectorAll('a');
    assert.equal(current.href, 'https://flowbite.com/docs/react/components/buttons/#button-sizes');
    assert.equal(previous.hash, '#button-sizes');
    assert.equal(fallback.hash, '');
    assert.equal(first.querySelector('[data-tech="v5"]').hash, '#default-button');
    const press = key => document.activeElement.dispatchEvent(new window.KeyboardEvent('keydown', { bubbles: true, key }));
    trigger.focus();
    press('ArrowDown');
    assert.equal(document.activeElement, current);
    press('ArrowDown');
    assert.equal(document.activeElement, previous);
    press('Escape');
    assert.equal(document.activeElement, trigger);
    assert.equal(navbar.open, false);
});

test('shared guides remember the component edition without changing the version badge', (t) => {
    const { navbar, document, window, location } = setup(t, { shared: true, preference: 'react' });
    const trigger = navbar.querySelector('summary');
    const [buttons, introduction, codex, reactButtons] = document.querySelectorAll('body > a');
    assert.equal(trigger.textContent, 'v5.0.0');
    assert.equal(buttons.getAttribute('href'), '/docs/react/components/buttons/?ref=intro#default-button');
    assert.equal(introduction.pathname, '/docs/getting-started/introduction/');
    assert.equal(navbar.querySelector('[aria-current]').href, location.href);
    assert.equal(codex.pathname, '/docs/ai-tools/codex/');
    window.sessionStorage.setItem('flowbite-docs-technology', 'v5');
    window.dispatchEvent(new window.PageTransitionEvent('pageshow', { persisted: true }));
    assert.equal(buttons.getAttribute('href'), '/docs/components/buttons/?ref=intro#default-button');
    assert.equal(reactButtons.pathname, '/docs/react/components/buttons/');
    assert.equal(trigger.textContent, 'v5.0.0');
});

test('technology menus keep each example’s anchor and return focus on Escape', (t) => {
    const { first, second, window, document, location } = setup(t);
    assert.equal(document.querySelector('#introContent .docs-technology'), null);
    assert.equal(document.querySelectorAll('.docs-preview-toolbar .docs-technology').length, 2);
    assert.equal(first.querySelector('summary').getAttribute('aria-label'), 'Example technology: React');
    assert.equal(first.querySelector('[data-tech="v5"]').href, 'https://flowbite.com/docs/components/buttons/#default-button');
    assert.equal(first.querySelector('[data-tech="v3"]').href, 'https://v3.flowbite.com/docs/components/buttons/#default-button');
    assert.equal(second.querySelector('[data-tech="react"]').hash, '#example-2');
    assert.equal(document.getElementById('example-2'), second.closest('.code-example'));
    location.hash = 'later';
    window.dispatchEvent(new window.Event('hashchange'));
    assert.equal(first.querySelector('a').hash, '#default-button');

    first.open = true;
    first.dispatchEvent(new window.KeyboardEvent('keydown', { bubbles: true, key: 'Escape' }));
    assert.equal(first.open, false);
    assert.equal(document.activeElement, first.querySelector('summary'));
    second.open = true;
    document.body.dispatchEvent(new window.Event('pointerdown', { bubbles: true }));
    assert.equal(second.open, false);
});

test('arrow keys and Escape navigate one level at a time', (t) => {
    const { first, document, window } = setup(t);
    const trigger = first.querySelector('summary');
    const tailwind = first.querySelector('.docs-versions > summary');
    const press = key => document.activeElement.dispatchEvent(new window.KeyboardEvent('keydown', { bubbles: true, key }));
    trigger.focus();
    press('ArrowDown');
    assert.equal(document.activeElement, tailwind);
    press('ArrowDown');
    assert.equal(document.activeElement.dataset.tech, 'react');
    press('ArrowUp');
    assert.equal(document.activeElement, tailwind);
    press('ArrowRight');
    assert.equal(document.activeElement.dataset.tech, 'v5');
    press('ArrowDown');
    assert.equal(document.activeElement.dataset.tech, 'v3');
    press('Escape');
    assert.equal(document.activeElement, tailwind);
    assert.equal(first.open, true);
    assert.equal(first.querySelector('.docs-versions').open, false);
    press('Escape');
    assert.equal(document.activeElement, trigger);
    assert.equal(first.open, false);
});

test('versions open on hover with space, flip near the edge, and expand inline on touch', (t) => {
    const { first, window } = setup(t);
    const versions = first.querySelector('.docs-versions');
    const tailwind = versions.querySelector('summary');
    const hover = () => versions.dispatchEvent(Object.assign(new window.Event('pointerenter'), { pointerType: 'mouse' }));
    first.querySelector('div').getBoundingClientRect = () => ({ left: 760, right: 952, width: 192 });
    first.open = true;
    first.dispatchEvent(new window.Event('toggle'));
    assert.equal(first.dataset.flyout, 'left');
    hover();
    assert.equal(versions.open, true);
    versions.dispatchEvent(new window.Event('pointerleave'));
    assert.equal(versions.open, false);
    hover();
    tailwind.click();
    versions.dispatchEvent(new window.Event('pointerleave'));
    assert.equal(versions.open, true);
    tailwind.click();
    assert.equal(versions.open, false);
    window.innerWidth = 1280;
    window.dispatchEvent(new window.Event('resize'));
    assert.equal(first.dataset.flyout, 'right');
    window.innerWidth = 360;
    window.dispatchEvent(new window.Event('resize'));
    assert.equal(first.dataset.flyout, undefined);
    hover();
    assert.equal(versions.open, false);
    tailwind.click();
    assert.equal(versions.open, true);
    first.open = false;
    first.dispatchEvent(new window.Event('toggle'));
    assert.equal(versions.open, false);
});

test('catalog tabs follow the docs edition, share choices and focus only visible links', (t) => {
    const { document, window } = setup(t);
    window.matchMedia = () => Object.assign(new window.EventTarget(), { matches: true });
    function catalog(name) {
        const menu = document.createElement('details');
        menu.innerHTML = `<summary>${name}</summary>
            <div class="catalog-tabs" role="tablist" hidden>
                <button role="tab" id="${name}-tw" data-technology="tailwind" aria-controls="${name}-html">Tailwind CSS</button>
                <button role="tab" id="${name}-jsx" data-technology="react" aria-controls="${name}-react">React</button>
            </div>
            <section id="${name}-html" class="catalog-group"><a href="/${name}/">Tailwind</a></section>
            <section id="${name}-react" class="catalog-group"><a href="/${name}/react/">React</a></section>`;
        document.body.append(menu);
        const unbind = bindCatalogMenu(menu);
        t.after(unbind);
        return menu;
    }
    const blocks = catalog('blocks');
    const templates = catalog('templates');
    const press = key => document.activeElement.dispatchEvent(new window.KeyboardEvent('keydown', { bubbles: true, key }));
    const trigger = blocks.querySelector('summary');
    trigger.focus();
    press('ArrowDown');
    assert.equal(document.activeElement.dataset.technology, 'react');
    assert.equal(blocks.querySelector('[role="tablist"]').hidden, false);
    assert.equal(blocks.querySelector('[role="tabpanel"]:not([hidden])').id, 'blocks-react');
    press('ArrowLeft');
    assert.equal(document.activeElement.dataset.technology, 'tailwind');
    assert.equal(document.activeElement.getAttribute('aria-selected'), 'true');
    press('ArrowDown');
    assert.equal(document.activeElement.pathname, '/blocks/');
    press('ArrowDown');
    assert.equal(document.activeElement.dataset.technology, 'tailwind');
    press('Escape');
    assert.equal(blocks.open, false);
    assert.equal(document.activeElement, trigger);
    templates.open = true;
    templates.dispatchEvent(new window.Event('toggle'));
    assert.equal(templates.querySelector('[aria-selected="true"]').dataset.technology, 'tailwind');
    templates.querySelector('[data-technology="react"]').click();
    assert.equal(templates.open, true);
    assert.equal(templates.querySelector('[role="tabpanel"]:not([hidden]) a').pathname, '/templates/react/');
});
