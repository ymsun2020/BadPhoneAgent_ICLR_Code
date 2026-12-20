export const DESK_THEMES = [
  { id: 'sunset', name: '山湖夕照', nameEn: 'Evening lake', background: 'linear-gradient(170deg,#c9a5a8 0%,#d4a87c 18%,#c8956a 30%,#a07858 42%,#6d6070 54%,#4a5568 66%,#2d3e50 100%)', foreground: '#ffffff' },
  { id: 'forest', name: '林间晨光', nameEn: 'Morning forest', background: 'linear-gradient(155deg,#a5c9ab 0%,#739e81 35%,#386e5b 65%,#1e443b 100%)', foreground: '#ffffff' },
  { id: 'ocean', name: '晴空海岸', nameEn: 'Ocean breeze', background: 'linear-gradient(170deg,#b9deee 0%,#78b9d3 35%,#327f9c 65%,#164e69 100%)', foreground: '#ffffff' },
  { id: 'paper', name: '简约纸白', nameEn: 'Simple paper', background: 'linear-gradient(155deg,#fffdf8 0%,#f2ece0 65%,#e4dbc9 100%)', foreground: '#413c33' },
] as const;
export type DeskThemeId = typeof DESK_THEMES[number]['id'];
export const getDeskTheme = (id?: string) => DESK_THEMES.find(theme => theme.id === id) ?? DESK_THEMES[0];
