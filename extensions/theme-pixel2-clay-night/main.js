// Pixel 2.0 Clay Night: a colour theme for Aether. Fired clay and sage: warm brown with a terracotta orange. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its day version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-clay-night',
  name: 'Pixel 2.0 Clay Night',
  dark: true,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-clay-day',
  ui: {
    bg: '#231d1a',
    panel: '#382d29',
    editor: '#2e2521',
    elevated: '#463832',
    hover: '#53433c',
    border: '#0d0b0a',
    text: '#e8ded8',
    muted: '#b3a29a',
    faint: '#89756b',
    accent: '#e07c51',
    accent2: '#8fb98a',
    accentText: '#230f06',
    danger: '#ff6f6a',
    warn: '#ffc54d',
    ok: '#82d67d'
  },
  syntax: {
    keyword: 'e0997b',
    string: 'a5e07b',
    number: 'e0be7b',
    comment: '9d8b82',
    fn: '7bbee0',
    type: 'be7be0',
    variable: 'e8ded8',
    operator: '7be0cf',
    tag: 'e07b8c',
    attr: 'b98ad1',
    regexp: '7be0ad',
    constant: 'd6bb85'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Clay Night is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Clay Night' });
