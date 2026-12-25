type PrismWindow = Window & { Prism?: { manual?: boolean } };

/** Must be imported before prismjs: stops Prism from highlighting the page on load, before React hydrates it. */
if (typeof window !== 'undefined') {
    (window as PrismWindow).Prism = { manual: true };
}

export {};
