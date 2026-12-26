// Driftwood Night: a colour theme for Aether. Sun-bleached wood: soft warm greys with a sand accent. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its day version is a theme of its own.

const THEME = {
  id: 'theme-calm-driftwood-night',
  name: 'Driftwood Night',
  dark: true,
  pack: 'Calm',
  style: 'default',
  pair: 'theme-calm-driftwood-day',
  ui: {
    bg: '#24211e',
    panel: '#2e2a26',
    editor: '#292521',
    elevated: '#3a352f',
    hover: '#423c36',
    border: '#3f3b36',
    text: '#e4dcd2',
    muted: '#b0a496',
    faint: '#817465',
    accent: '#d6a873',
    accent2: '#8bb4b0',
    accentText: '#201509',
    danger: '#ff6f6a',
    warn: '#ffc54d',
    ok: '#82d67d'
  },
  syntax: {
    keyword: 'e0ad7b',
    string: 'a5e07b',
    number: 'e0c77b',
    comment: '9a8d7e',
    fn: '7bb6e0',
    type: '9d7be0',
    variable: 'e4dcd2',
    operator: '7be0e0',
    tag: 'e0837b',
    attr: 'a28ad1',
    regexp: '7be0b6',
    constant: 'd6c285'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Driftwood Night is there now)', () => aether.commands.run('view.theme'), { category: 'Driftwood Night' });
