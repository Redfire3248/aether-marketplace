// Pixel 2.0 Harbor Day: a colour theme for Aether. A night at the docks: deep navy with brass and sea blue. Pick it in the theme picker (Ctrl+Alt+T).
// Every colour is checked to be easy to read on the background it sits on. Its night version is a theme of its own.

const THEME = {
  id: 'theme-pixel2-harbor-day',
  name: 'Pixel 2.0 Harbor Day',
  dark: false,
  pack: 'Pixel 2.0 Colours',
  style: 'pixel2',
  pair: 'theme-pixel2-harbor-night',
  ui: {
    bg: '#b2bfd1',
    panel: '#dae0e9',
    editor: '#eaeef3',
    elevated: '#f4f6f8',
    hover: '#cad3e0',
    border: '#2a2f37',
    text: '#212731',
    muted: '#454d58',
    faint: '#747e8e',
    accent: '#61470b',
    accent2: '#185260',
    accentText: '#ffffff',
    danger: '#912323',
    warn: '#8a5200',
    ok: '#2c6b2f'
  },
  syntax: {
    keyword: '866618',
    string: '167948',
    number: '9c581c',
    comment: '5e6978',
    fn: '1c719c',
    type: '511c9c',
    variable: '212731',
    operator: '17757e',
    tag: '9c261c',
    attr: '542f89',
    regexp: '167961',
    constant: '8f5828'
  }
};

aether.themes.add(THEME);
aether.commands.register('pick', 'Theme: Pick a Theme (Pixel 2.0 Harbor Day is there now)', () => aether.commands.run('view.theme'), { category: 'Pixel 2.0 Harbor Day' });
