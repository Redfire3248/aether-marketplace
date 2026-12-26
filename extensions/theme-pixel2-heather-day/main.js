// Pixel 2.0 Heather Day: a colour theme for Aether. A hill in late summer: grey violet with golden light. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its night version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-heather-day',
  name: 'Pixel 2.0 Heather Day',
  dark: false,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-heather-night',
  ui: {
    bg: '#c0b9cb',
    panel: '#e1dde6',
    editor: '#eeecf1',
    elevated: '#f6f5f7',
    hover: '#d4cfdb',
    border: '#302d34',
    text: '#272131',
    muted: '#50485b',
    faint: '#827991',
    accent: '#634400',
    accent2: '#543a96',
    accentText: '#ffffff',
    danger: '#8f2222',
    warn: '#8a5200',
    ok: '#2c6b2f'
  },
  syntax: {
    keyword: '8b6419',
    string: '267916',
    number: '9c511c',
    comment: '695e78',
    fn: '1c5c9c',
    type: '711c9c',
    variable: '272131',
    operator: '17757e',
    tag: '9c1c46',
    attr: '6b2f89',
    regexp: '167958',
    constant: '8f5328'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Heather Day is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Heather Day' });
