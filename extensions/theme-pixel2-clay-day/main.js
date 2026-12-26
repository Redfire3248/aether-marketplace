// Pixel 2.0 Clay Day: a colour theme for Aether. Fired clay and sage: warm brown with a terracotta orange. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its night version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-clay-day',
  name: 'Pixel 2.0 Clay Day',
  dark: false,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-clay-night',
  ui: {
    bg: '#cbbeb9',
    panel: '#e6e0dd',
    editor: '#f1edec',
    elevated: '#f7f6f5',
    hover: '#dbd3cf',
    border: '#342f2d',
    text: '#312621',
    muted: '#584c45',
    faint: '#8d7b73',
    accent: '#873417',
    accent2: '#33572f',
    accentText: '#ffffff',
    danger: '#932323',
    warn: '#8a5200',
    ok: '#2c6b2f'
  },
  syntax: {
    keyword: '9c421c',
    string: '3f7916',
    number: '8b6419',
    comment: '78665e',
    fn: '1c719c',
    type: '711c9c',
    variable: '312621',
    operator: '157767',
    tag: '9c1c31',
    attr: '6b2f89',
    regexp: '167948',
    constant: '856525'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Clay Day is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Clay Day' });
