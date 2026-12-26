// Pixel 2.0 Lichen Night: a colour theme for Aether. Grey stone with moss on it: soft grey-green with a yellow. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its day version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-lichen-night',
  name: 'Pixel 2.0 Lichen Night',
  dark: true,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-lichen-day',
  ui: {
    bg: '#1d211c',
    panel: '#2e342d',
    editor: '#252b24',
    elevated: '#394137',
    hover: '#444d42',
    border: '#0b0c0b',
    text: '#deeadc',
    muted: '#9bb096',
    faint: '#6c8367',
    accent: '#e3cf4d',
    accent2: '#76c0a0',
    accentText: '#231f06',
    danger: '#ff6f6a',
    warn: '#ffc54d',
    ok: '#82d67d'
  },
  syntax: {
    keyword: 'e0d37b',
    string: '7be07b',
    number: 'e0ad7b',
    comment: '839a7e',
    fn: '7bc7e0',
    type: 'ad7be0',
    variable: 'deeadc',
    operator: '7be0c7',
    tag: 'e08c7b',
    attr: 'ad8ad1',
    regexp: '7be0ad',
    constant: 'd6ad85'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Lichen Night is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Lichen Night' });
