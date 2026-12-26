// Pixel 2.0 Coral Night: a colour theme for Aether. A warm reef: deep teal water with coral orange. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its day version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-coral-night',
  name: 'Pixel 2.0 Coral Night',
  dark: true,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-coral-day',
  ui: {
    bg: '#152628',
    panel: '#213c40',
    editor: '#1b3134',
    elevated: '#294a4f',
    hover: '#31585e',
    border: '#090e0e',
    text: '#f0f6f6',
    muted: '#a3b7ba',
    faint: '#6d878b',
    accent: '#ff8a70',
    accent2: '#6fd6c0',
    accentText: '#290700',
    danger: '#ff7974',
    warn: '#ffc54d',
    ok: '#82d67d'
  },
  syntax: {
    keyword: 'e08f7b',
    string: '7be0ad',
    number: 'e0be7b',
    comment: '82999d',
    fn: '7bb6e0',
    type: 'be7be0',
    variable: 'f0f6f6',
    operator: '7be0d8',
    tag: 'e07b9d',
    attr: 'b98ad1',
    regexp: '7be0c7',
    constant: 'd6bb85'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Coral Night is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Coral Night' });
