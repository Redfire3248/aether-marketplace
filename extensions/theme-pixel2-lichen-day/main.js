// Pixel 2.0 Lichen Day: a colour theme for Aether. Grey stone with moss on it: soft grey-green with a yellow. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its night version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-lichen-day',
  name: 'Pixel 2.0 Lichen Day',
  dark: false,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-lichen-night',
  ui: {
    bg: '#bfc6bd',
    panel: '#e0e4e0',
    editor: '#eef0ed',
    elevated: '#f6f7f5',
    hover: '#d3d8d2',
    border: '#2f322f',
    text: '#233121',
    muted: '#455442',
    faint: '#71866d',
    accent: '#5a5000',
    accent2: '#1f5b42',
    accentText: '#ffffff',
    danger: '#972424',
    warn: '#8a5200',
    ok: '#2c6b2f'
  },
  syntax: {
    keyword: '796c16',
    string: '167c16',
    number: '9c5c1c',
    comment: '5d7158',
    fn: '1a7593',
    type: '5c1c9c',
    variable: '233121',
    operator: '167961',
    tag: '9c311c',
    attr: '5c2f89',
    regexp: '167c49',
    constant: '8f5c28'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Lichen Day is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Lichen Day' });
