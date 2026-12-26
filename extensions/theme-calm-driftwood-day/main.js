// Driftwood Day: a colour theme for Aether. Sun-bleached wood: soft warm greys with a sand accent. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its night version is a theme of its own.

const THEME = {
  id: 'theme-calm-driftwood-day',
  name: 'Driftwood Day',
  dark: false,
  pack: 'Calm',
  style: 'default',
  pair: 'theme-calm-driftwood-night',
  ui: {
    bg: '#e8e6e3',
    panel: '#f0efed',
    editor: '#f7f6f5',
    elevated: '#fafaf9',
    hover: '#e3e1de',
    border: '#cac7c4',
    text: '#312921',
    muted: '#61574c',
    faint: '#92877a',
    accent: '#8a5520',
    accent2: '#2f6763',
    accentText: '#ffffff',
    danger: '#b02a2a',
    warn: '#8a5200',
    ok: '#2c6b2f'
  },
  syntax: {
    keyword: '9c5c1c',
    string: '417e17',
    number: '896d19',
    comment: '786c5e',
    fn: '1c679c',
    type: '461c9c',
    variable: '312921',
    operator: '167c7c',
    tag: '9c261c',
    attr: '4d2f89',
    regexp: '178054',
    constant: '856e25'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Driftwood Day is there now)', () => aether.commands.run('view.theme'), { category: 'Driftwood Day' });
