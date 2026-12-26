// Pixel 2.0 Coral Day: a colour theme for Aether. A warm reef: deep teal water with coral orange. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its night version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-coral-day',
  name: 'Pixel 2.0 Coral Day',
  dark: false,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-coral-night',
  ui: {
    bg: '#b0cfd3',
    panel: '#d9e8ea',
    editor: '#eaf2f3',
    elevated: '#f4f8f9',
    hover: '#c9dee1',
    border: '#293638',
    text: '#212f31',
    muted: '#46575a',
    faint: '#6f8588',
    accent: '#96321d',
    accent2: '#125f53',
    accentText: '#ffffff',
    danger: '#9d2626',
    warn: '#8a5200',
    ok: '#2c6b2f'
  },
  syntax: {
    keyword: '9c351c',
    string: '167c49',
    number: '8d6619',
    comment: '5b7174',
    fn: '1c679c',
    type: '711c9c',
    variable: '212f31',
    operator: '167971',
    tag: '9c1c46',
    attr: '6b2f89',
    regexp: '167961',
    constant: '876726'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Coral Day is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Coral Day' });
