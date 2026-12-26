// Pixel 2.0 Orchard Night: a colour theme for Aether. Plum bark and green apples: dusky purple with a fresh green. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its day version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-orchard-night',
  name: 'Pixel 2.0 Orchard Night',
  dark: true,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-orchard-day',
  ui: {
    bg: '#231a23',
    panel: '#372a37',
    editor: '#2d222d',
    elevated: '#443444',
    hover: '#513d51',
    border: '#0d0a0d',
    text: '#e7d7e7',
    muted: '#b49cb4',
    faint: '#8c6e8c',
    accent: '#9ccf5a',
    accent2: '#e58aa8',
    accentText: '#162009',
    danger: '#ff6f6a',
    warn: '#ffc54d',
    ok: '#82d67d'
  },
  syntax: {
    keyword: 'a5e07b',
    string: 'e0be7b',
    number: 'e0ad7b',
    comment: 'a085a0',
    fn: '7bb6e0',
    type: 'e07bbe',
    variable: 'e7d7e7',
    operator: '7be0d8',
    tag: 'e07b8c',
    attr: 'd18ab9',
    regexp: '7be09d',
    constant: 'd6ad85'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Orchard Night is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Orchard Night' });
