import React from 'react';
import Split from 'react-split';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Editor from './components/Editor';
import Terminal from './components/Terminal';
import { EditorProvider, useEditor } from './context/EditorContext';
import { themes } from './services/themes';
import './App.css';

const AppContent = () => {
  const { theme } = useEditor();
  
  // Apply document-level theme classes for global background
  React.useEffect(() => {
    const lightThemes = ['light', 'github-light', 'bluloco-light'];
    const isLight = lightThemes.includes(theme) || (themes[theme] && themes[theme].base === 'vs');
    
    if (isLight) {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = themes[theme]?.colors['editor.background'] || '#e5e7eb';
    } else {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = themes[theme]?.colors['editor.background'] || '#020617';
    }

    const fg = themes[theme]?.colors['editor.foreground'] || (isLight ? '#24292e' : '#f8f8f2');
    document.documentElement.style.setProperty('--theme-fg', fg);
    document.documentElement.style.setProperty('--theme-bg', themes[theme]?.colors['editor.background'] || (isLight ? '#ffffff' : '#1e1e1e'));
  }, [theme]);
  
  return (
    <div className="h-screen w-full p-2 flex flex-col font-sans transition-colors duration-200">
      <div className="flex-1 flex flex-col rounded-2xl border dark:border-indigo-500/20 border-gray-300 dark:bg-[#0f172a] bg-white overflow-hidden shadow-2xl transition-colors duration-200">
        <Navbar />
        
        {/* Three Pane Layout: Sidebar | Editor | Terminal */}
        <Split 
          sizes={[20, 50, 30]} 
          minSize={[200, 300, 200]}
          expandToMin={false}
          gutterSize={4}
          gutterAlign="center"
          snapOffset={30}
          dragInterval={1}
          direction="horizontal"
          cursor="col-resize"
          className="flex-1 flex split-container dark:bg-[#020617] bg-gray-50 transition-colors duration-200 overflow-hidden"
        >
          {/* Pane 1: Sidebar */}
          <div className="h-full overflow-hidden flex flex-col">
            <Sidebar />
          </div>
          
          {/* Pane 2: Editor */}
          <div className="relative border-x dark:border-white/5 border-gray-200 flex flex-col h-full overflow-hidden">
            <Editor />
          </div>
          
          {/* Pane 3: Terminal & AI */}
          <div className="h-full overflow-hidden flex flex-col">
            <Terminal />
          </div>
        </Split>
        
        {/* Footer: Keyboard Shortcut Legend */}
        <div className="h-6 bg-gray-100 dark:bg-[#020617] border-t border-gray-300 dark:border-white/5 flex items-center px-4 gap-6 text-[10px] text-gray-500 font-medium select-none">
          <span className="flex items-center gap-1"><kbd className="bg-gray-200 dark:bg-white/10 px-1 rounded">Ctrl</kbd> + <kbd className="bg-gray-200 dark:bg-white/10 px-1 rounded">S</kbd> to Save</span>
          <span className="flex items-center gap-1"><kbd className="bg-gray-200 dark:bg-white/10 px-1 rounded">Ctrl</kbd> + <kbd className="bg-gray-200 dark:bg-white/10 px-1 rounded">Enter</kbd> to Run</span>
          <span className="ml-auto text-indigo-500/80 font-bold tracking-widest">CODEASE</span>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <EditorProvider>
      <AppContent />
    </EditorProvider>
  );
}

export default App;