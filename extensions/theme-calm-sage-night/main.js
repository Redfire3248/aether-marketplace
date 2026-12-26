// Sage Night: a colour theme for Aether. Dried herbs on a shelf: muted greens with a little gold. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its day version is a theme of its own.

const THEME = {
  id: 'theme-calm-sage-night',
  name: 'Sage Night',
  dark: true,
  pack: 'Calm',
  style: 'default',
  pair: 'theme-calm-sage-day',
  ui: {
    bg: '#1e241e',
    panel: '#272d27',
    editor: '#222822',
    elevated: '#303830',
    hover: '#374137',
    border: '#373e37',
    text: '#d2e4d2',
    muted: '#96b096',
    faint: '#617c61',
    accent: '#9cc59a',
    accent2: '#d7b98a',
    accentText: '#0f1a0f',
    danger: '#ff6f6a',
    warn: '#ffc54d',
    ok: '#82d67d'
  },
  syntax: {
    keyword: '7be07b',
    string: 'e0be7b',
    number: 'e0a57b',
    comment: '7e9a7e',
    fn: '7bbee0',
    type: 'be7be0',
    variable: 'd2e4d2',
    operator: '7be0cf',
    tag: 'e07b7b',
    attr: 'b98ad1',
    regexp: '7be0b6',
    constant: 'd6a785'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Sage Night is there now)', () => aether.commands.run('view.theme'), { category: 'Sage Night' });
