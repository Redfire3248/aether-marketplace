// Fog Day: a colour theme for Aether. A grey morning by the sea: cool blue greys, nothing loud. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its night version is a theme of its own.

const THEME = {
  id: 'theme-calm-fog-day',
  name: 'Fog Day',
  dark: false,
  pack: 'Calm',
  style: 'default',
  pair: 'theme-calm-fog-night',
  ui: {
    bg: '#e3e6e8',
    panel: '#edeef0',
    editor: '#f5f6f7',
    elevated: '#f9fafa',
    hover: '#dde0e4',
    border: '#c4c7ca',
    text: '#212931',
    muted: '#4c5761',
    faint: '#7e8996',
    accent: '#2f5c91',
    accent2: '#5b4b93',
    accentText: '#ffffff',
    danger: '#b02a2a',
    warn: '#8a5200',
    ok: '#2c6b2f'
  },
  syntax: {
    keyword: '1c519c',
    string: '178039',
    number: '9c5c1c',
    comment: '5e6b78',
    fn: '1b7998',
    type: '511c9c',
    variable: '212931',
    operator: '187b84',
    tag: '9c1c31',
    attr: '542f89',
    regexp: '177e64',
    constant: '8f5c28'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Fog Day is there now)', () => aether.commands.run('view.theme'), { category: 'Fog Day' });
