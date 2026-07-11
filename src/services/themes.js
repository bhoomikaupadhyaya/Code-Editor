export const themes = {
  'dracula': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'ff79c6', fontStyle: 'bold' },
      { token: 'string', foreground: 'f1fa8c' },
      { token: 'comment', foreground: '6272a4', fontStyle: 'italic' },
      { token: 'number', foreground: 'bd93f9' },
      { token: 'identifier', foreground: 'f8f8f2' }
    ],
    colors: {
      'editor.background': '#282a36',
      'editor.foreground': '#f8f8f2',
    }
  },
  'one-dark-pro': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'c678dd' },
      { token: 'string', foreground: '98c379' },
      { token: 'comment', foreground: '5c6370', fontStyle: 'italic' },
      { token: 'number', foreground: 'd19a66' }
    ],
    colors: {
      'editor.background': '#282c34',
      'editor.foreground': '#abb2bf',
    }
  },
  'tokyo-night': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'bb9af7' },
      { token: 'string', foreground: '9ece6a' },
      { token: 'comment', foreground: '565f89', fontStyle: 'italic' },
      { token: 'number', foreground: 'ff9e64' }
    ],
    colors: {
      'editor.background': '#1a1b26',
      'editor.foreground': '#c0caf5',
    }
  },
  'catppuccin-mocha': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'cba6f7' },
      { token: 'string', foreground: 'a6e3a1' },
      { token: 'comment', foreground: '6c7086', fontStyle: 'italic' },
      { token: 'number', foreground: 'fab387' }
    ],
    colors: {
      'editor.background': '#1e1e2e',
      'editor.foreground': '#cdd6f4',
    }
  },
  'nord': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: '81a1c1' },
      { token: 'string', foreground: 'a3be8c' },
      { token: 'comment', foreground: '4c566a', fontStyle: 'italic' },
      { token: 'number', foreground: 'b48ead' }
    ],
    colors: {
      'editor.background': '#2e3440',
      'editor.foreground': '#d8dee9',
    }
  },
  'monokai-pro': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'ff6188' },
      { token: 'string', foreground: 'ffd866' },
      { token: 'comment', foreground: '727072', fontStyle: 'italic' },
      { token: 'number', foreground: 'ab9df2' }
    ],
    colors: {
      'editor.background': '#2d2a2e',
      'editor.foreground': '#fcfcfa',
    }
  },
  'synthwave-84': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'f92aad', fontStyle: 'bold' },
      { token: 'string', foreground: 'ff8b39' },
      { token: 'comment', foreground: '848bbd', fontStyle: 'italic' },
      { token: 'number', foreground: 'f97e72' }
    ],
    colors: {
      'editor.background': '#2b213a',
      'editor.foreground': '#b6b1b1',
    }
  },
  'shades-of-purple': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'ff9d00', fontStyle: 'bold' },
      { token: 'string', foreground: 'a5ff90' },
      { token: 'comment', foreground: 'b362ff', fontStyle: 'italic' },
      { token: 'number', foreground: 'ff628c' }
    ],
    colors: {
      'editor.background': '#2d2b55',
      'editor.foreground': '#fad000',
    }
  },
  'cobalt2': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'ff9d00' },
      { token: 'string', foreground: 'a5ff90' },
      { token: 'comment', foreground: '0088ff', fontStyle: 'italic' },
      { token: 'number', foreground: 'ff628c' }
    ],
    colors: {
      'editor.background': '#193549',
      'editor.foreground': '#e1efff',
    }
  },
  'github-light': {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'd73a49' },
      { token: 'string', foreground: '032f62' },
      { token: 'comment', foreground: '6a737d', fontStyle: 'italic' },
      { token: 'number', foreground: '005cc5' }
    ],
    colors: {
      'editor.background': '#ffffff',
      'editor.foreground': '#24292e',
    }
  },
  'bluloco-light': {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'a626a4' },
      { token: 'string', foreground: '50a14f' },
      { token: 'comment', foreground: 'a0a1a7', fontStyle: 'italic' },
      { token: 'number', foreground: '986801' }
    ],
    colors: {
      'editor.background': '#f9f9f9',
      'editor.foreground': '#383a42',
    }
  },
  'ayu-mirage': {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'ff8f40' },
      { token: 'string', foreground: 'aad94c' },
      { token: 'comment', foreground: '5c6773', fontStyle: 'italic' },
      { token: 'number', foreground: 'd2a6ff' }
    ],
    colors: {
      'editor.background': '#1f2430',
      'editor.foreground': '#cbccc6',
    }
  }
};

export const defineCustomThemes = (monaco) => {
  Object.keys(themes).forEach(themeName => {
    monaco.editor.defineTheme(themeName, themes[themeName]);
  });
};
