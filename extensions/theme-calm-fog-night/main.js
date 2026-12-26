// Fog Night: a colour theme for Aether. A grey morning by the sea: cool blue greys, nothing loud. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its day version is a theme of its own.

const THEME = {
  id: 'theme-calm-fog-night',
  name: 'Fog Night',
  dark: true,
  pack: 'Calm',
  style: 'default',
  pair: 'theme-calm-fog-day',
  ui: {
    bg: '#1d2125',
    panel: '#252a2f',
    editor: '#212529',
    elevated: '#2e343b',
    hover: '#353c43',
    border: '#353b40',
    text: '#d2dbe4',
    muted: '#96a3b0',
    faint: '#677583',
    accent: '#8fb4e0',
    accent2: '#b5a6dc',
    accentText: '#091320',
    danger: '#ff6f6a',
    warn: '#ffc54d',
    ok: '#82d67d'
  },
  syntax: {
    keyword: '7ba5e0',
    string: '7be09d',
    number: 'e0ad7b',
    comment: '818f9c',
    fn: '7bc7e0',
    type: 'a57be0',
    variable: 'd2dbe4',
    operator: '7bd8e0',
    tag: 'e07b8c',
    attr: 'a78ad1',
    regexp: '7be0c7',
    constant: 'd6ad85'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Fog Night is there now)', () => aether.commands.run('view.theme'), { category: 'Fog Night' });
