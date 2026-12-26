// Pixel 2.0 Orchard Day: a colour theme for Aether. Plum bark and green apples: dusky purple with a fresh green. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its night version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-orchard-day',
  name: 'Pixel 2.0 Orchard Day',
  dark: false,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-orchard-night',
  ui: {
    bg: '#cabaca',
    panel: '#e5dee5',
    editor: '#f1ecf1',
    elevated: '#f7f5f7',
    hover: '#dad0da',
    border: '#342d34',
    text: '#312131',
    muted: '#5a465a',
    faint: '#8f768f',
    accent: '#37560f',
    accent2: '#89284c',
    accentText: '#ffffff',
    danger: '#912323',
    warn: '#8a5200',
    ok: '#2c6b2f'
  },
  syntax: {
    keyword: '3f7916',
    string: '8b6419',
    number: '9a5b1c',
    comment: '785e78',
    fn: '1c679c',
    type: '9c1c71',
    variable: '312131',
    operator: '15776f',
    tag: '9c1c31',
    attr: '892f6b',
    regexp: '167936',
    constant: '8f5c28'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Orchard Day is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Orchard Day' });
