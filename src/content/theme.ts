export const themeStorageKey = "portfolio-theme";
export const motionPreference = "(prefers-reduced-motion: reduce)";

export const themeBootstrap = `try{if(localStorage.getItem(${JSON.stringify(themeStorageKey)})==="dark")document.documentElement.dataset.theme="dark"}catch{}`;

export const prefersStillness = () => window.matchMedia(motionPreference).matches;
