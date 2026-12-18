// one palette per theme, dep free so main and every renderer can require it.
// keys become css custom properties on :root (bg -> --bg).
// greys are neutral (no warm cast) and the accent is monochrome: white on the
// dark themes, black on light. accent-fill sits under on-accent text.
// preload.ts repeats the dark and oled bg values (sandboxed, cannot import this)

export type Theme = 'dark' | 'oled' | 'light';

export const THEMES: Record<Theme, Record<string, string>> = {
    dark: {
        'bg': '#161616', 'deep': '#101010', 'bar': '#1a1a1a', 'panel': '#131313', 'card': '#1e1e1e',
        'btn': '#262626', 'line': '#2e2e2e', 'line-soft': '#212121',
        'text': '#e6e6e6', 'text2': '#c8c8c8', 'strong': '#ffffff', 'muted': '#a3a3a3', 'sub': '#8f8f8f',
        'accent': '#ffffff', 'accent-fill': '#e6e6e6', 'on-accent': '#000000', 'tint': 'rgba(255,255,255,.06)', 'scroll': '#3a3a3a',
        'ok': '#5fb878', 'err': '#e06c6c', 'warn': '#d8a33c',
    },
    // true black surfaces so oled pixels switch off; lines carry the structure
    oled: {
        'bg': '#000000', 'deep': '#000000', 'bar': '#000000', 'panel': '#000000', 'card': '#0d0d0d',
        'btn': '#1a1a1a', 'line': '#262626', 'line-soft': '#1a1a1a',
        'text': '#e6e6e6', 'text2': '#c8c8c8', 'strong': '#ffffff', 'muted': '#a3a3a3', 'sub': '#8f8f8f',
        'accent': '#ffffff', 'accent-fill': '#e6e6e6', 'on-accent': '#000000', 'tint': 'rgba(255,255,255,.08)', 'scroll': '#333333',
        'ok': '#5fb878', 'err': '#e06c6c', 'warn': '#d8a33c',
    },
    // white page to match bandcamp's own pages; status colors darkened to keep 4.5:1 on white
    light: {
        'bg': '#ffffff', 'deep': '#f2f2f2', 'bar': '#f7f7f7', 'panel': '#f7f7f7', 'card': '#ffffff',
        'btn': '#e9e9e9', 'line': '#d6d6d6', 'line-soft': '#e4e4e4',
        'text': '#1a1a1a', 'text2': '#333333', 'strong': '#000000', 'muted': '#595959', 'sub': '#666666',
        'accent': '#000000', 'accent-fill': '#111111', 'on-accent': '#ffffff', 'tint': 'rgba(0,0,0,.05)', 'scroll': '#c2c2c2',
        'ok': '#23723f', 'err': '#b3261e', 'warn': '#8a5d00',
    },
};

export function asTheme(v: unknown): Theme {
    return v === 'oled' || v === 'light' ? v : 'dark';
}
