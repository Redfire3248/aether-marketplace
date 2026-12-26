// Pixel 2.0 Heather Night: a colour theme for Aether. A hill in late summer: grey violet with golden light. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its day version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-heather-night',
  name: 'Pixel 2.0 Heather Night',
  dark: true,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-heather-day',
  ui: {
    bg: '#1e1a23',
    panel: '#2f2938',
    editor: '#26212e',
    elevated: '#3a3246',
    hover: '#453c53',
    border: '#0b0a0d',
    text: '#dad2e4',
    muted: '#a59ab3',
    faint: '#7d708f',
    accent: '#e8b84a',
    accent2: '#b79cf0',
    accentText: '#241b05',
    danger: '#ff6f6a',
    warn: '#ffc54d',
    ok: '#82d67d'
  },
  syntax: {
    keyword: 'e0be7b',
    string: '8ce07b',
    number: 'e0a57b',
    comment: '9287a1',
    fn: '7bade0',
    type: 'be7be0',
    variable: 'dad2e4',
    operator: '7bd8e0',
    tag: 'e07b9d',
    attr: 'b98ad1',
    regexp: '7be0be',
    constant: 'd6a785'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Heather Night is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Heather Night' });
