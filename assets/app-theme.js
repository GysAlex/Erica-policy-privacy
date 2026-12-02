(() => {
    const root = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    const telegram = window.Telegram?.WebApp;

    const applyTelegramTheme = () => {
        if (!telegram?.themeParams) return;

        const mapping = {
            bg_color: 'bg',
            secondary_bg_color: 'secondary-bg',
            text_color: 'text',
            hint_color: 'hint',
            link_color: 'link',
            button_color: 'button',
            button_text_color: 'button-text',
            accent_text_color: 'accent-text',
            section_separator_color: 'section-separator'
        };

        for (const [telegramName, cssName] of Object.entries(mapping)) {
            if (telegram.themeParams[telegramName]) {
                root.style.setProperty(`--tg-theme-${cssName}-color`, telegram.themeParams[telegramName]);
            }
        }
    };

    const applyTheme = (dark) => {
        root.classList.toggle('dark', dark);
        root.classList.toggle('light', !dark);
        icon?.classList.toggle('fa-moon', !dark);
        icon?.classList.toggle('fa-sun', dark);
        document.querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', dark ? '#212121' : '#ffffff');
    };

    applyTelegramTheme();

    const saved = localStorage.getItem('color-scheme');
    let dark = saved
        ? saved === 'dark'
        : telegram
            ? telegram.colorScheme === 'dark'
            : window.matchMedia('(prefers-color-scheme: dark)').matches;

    applyTheme(dark);
    telegram?.ready();
    telegram?.expand();

    toggle?.addEventListener('click', () => {
        dark = !dark;
        localStorage.setItem('color-scheme', dark ? 'dark' : 'light');
        applyTheme(dark);
    });

    telegram?.onEvent('themeChanged', () => {
        applyTelegramTheme();
        if (!localStorage.getItem('color-scheme')) {
            applyTheme(telegram.colorScheme === 'dark');
        }
    });
})();
