// Static guides render the same placeholder for everyone. Only enhance it for
// a browser with a Flowbite session, once per page even with multiple prompts.
(() => {
    const prompts = document.querySelectorAll('.docs-prompt');
    if (!prompts.length) return;

    for (const prompt of prompts) {
        const button = prompt.querySelector('button');
        const text = prompt.querySelector('[data-prompt-text]');
        const status = prompt.querySelector('[role="status"]');
        let reset;
        if (!navigator.clipboard?.writeText) continue;
        button.hidden = false;
        button.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(text.textContent);
                button.dataset.copied = '';
                status.textContent = 'Prompt copied';
            } catch {
                const selection = window.getSelection();
                selection?.selectAllChildren(text);
                status.textContent = 'Prompt selected. Use your device’s copy command.';
            }
            clearTimeout(reset);
            reset = setTimeout(() => {
                delete button.dataset.copied;
                status.textContent = '';
            }, 2000);
        });
    }

    const avatars = document.querySelectorAll('.docs-prompt-avatar');
    const placeholder = avatars[0].firstElementChild.cloneNode(true);
    async function showAvatar() {
        if (!/(?:^|;\s*)sb-[\w-]+-auth-token(?:\.\d+)?=/.test(document.cookie)) return;
        const response = await fetch('/api/account/avatar/', {
            mode: 'same-origin', cache: 'no-store', redirect: 'error',
        });
        if (response.status !== 200) return;
        const { photo, initial } = await response.json();
        for (const avatar of avatars) {
            if (initial) {
                avatar.textContent = initial;
                avatar.dataset.initial = '';
            }
            if (!photo) continue;
            const image = new Image(32, 32);
            image.alt = '';
            image.referrerPolicy = 'no-referrer';
            image.onload = () => avatar.replaceChildren(image);
            image.src = photo;
        }
    }

    showAvatar().catch(() => {});
    window.addEventListener('pageshow', event => {
        if (!event.persisted) return;
        for (const avatar of avatars) {
            delete avatar.dataset.initial;
            avatar.replaceChildren(placeholder.cloneNode(true));
        }
        showAvatar().catch(() => {});
    });
})();
