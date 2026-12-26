// Pixel 2.0 Harbor Night: a colour theme for Aether. A night at the docks: deep navy with brass and sea blue. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its day version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-harbor-night',
  name: 'Pixel 2.0 Harbor Night',
  dark: true,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-harbor-day',
  ui: {
    bg: '#161d27',
    panel: '#232e3e',
    editor: '#1c2633',
    elevated: '#2b394d',
    hover: '#33445b',
    border: '#090b0e',
    text: '#d4dbe5',
    muted: '#99a4b2',
    faint: '#6b7889',
    accent: '#d8b45a',
    accent2: '#5fb7c9',
    accentText: '#211a08',
    danger: '#ff6f6a',
    warn: '#ffc54d',
    ok: '#82d67d'
  },
  syntax: {
    keyword: 'e0c27b',
    string: '7be0ad',
    number: 'e0aa7b',
    comment: '828e9d',
    fn: '7bbee0',
    type: 'a57be0',
    variable: 'd4dbe5',
    operator: '7bd8e0',
    tag: 'e0837b',
    attr: 'a78ad1',
    regexp: '7be0c7',
    constant: 'd6ab85'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Harbor Night is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Harbor Night' });
