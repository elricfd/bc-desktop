// paints the active palette onto :root. required from <head> of every local page,
// before its stylesheet, so first paint already has the right colors
import { ipcRenderer } from 'electron';
import { THEMES, asTheme } from './palette';

function apply(name: unknown): void {
    const theme = asTheme(name);
    const root = document.documentElement;
    for (const [k, v] of Object.entries(THEMES[theme])) root.style.setProperty('--' + k, v);
    root.dataset.theme = theme;
    // native checkboxes, selects and scrollbars follow
    root.style.colorScheme = theme === 'light' ? 'light' : 'dark';
}

let initial: unknown = 'dark';
try { initial = ipcRenderer.sendSync('app:theme'); } catch { /* default dark */ }
apply(initial);
ipcRenderer.on('theme:changed', (_e, name: unknown) => apply(name));
