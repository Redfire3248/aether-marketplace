// Sage Day: a colour theme for Aether. Dried herbs on a shelf: muted greens with a little gold. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its night version is a theme of its own.

const THEME = {
  id: 'theme-calm-sage-day',
  name: 'Sage Day',
  dark: false,
  pack: 'Calm',
  style: 'default',
  pair: 'theme-calm-sage-night',
  ui: {
    bg: '#e4e7e4',
    panel: '#edf0ed',
    editor: '#f5f7f5',
    elevated: '#fafafa',
    hover: '#dee3de',
    border: '#c5c9c5',
    text: '#213121',
    muted: '#4c614c',
    faint: '#768f76',
    accent: '#3c6b3a',
    accent2: '#7a5524',
    accentText: '#ffffff',
    danger: '#b02a2a',
    warn: '#8a5200',
    ok: '#2c6b2f'
  },
  syntax: {
    keyword: '178217',
    string: '91691a',
    number: '9c511c',
    comment: '5d775d',
    fn: '1c719c',
    type: '711c9c',
    variable: '213121',
    operator: '177e6d',
    tag: '9c1c1c',
    attr: '6b2f89',
    regexp: '178054',
    constant: '8f5328'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Sage Day is there now)', () => aether.commands.run('view.theme'), { category: 'Sage Day' });
