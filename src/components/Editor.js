import React, { useEffect, useCallback } from 'react';
import MonacoEditor from '@monaco-editor/react';
import { useEditor } from '../context/EditorContext';
import Tabs from './Tabs';
import { Code2, FilePlus2, Library, ChevronRight } from 'lucide-react';
import { defineCustomThemes } from '../services/themes';

const Editor = () => {
  const { code, setCode, language, saveActiveFile, activeFile, theme, createNewFile, editorFont } = useEditor();

  const handleKeyDown = useCallback((e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      saveActiveFile();
    }
  }, [saveActiveFile]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleDrop = (e) => {
    e.preventDefault();
    const snippet = e.dataTransfer.getData('text/plain');
    if (snippet && activeFile) {
      // In a real monaco setup, we'd insert at cursor. 
      // For simplicity here, we'll append or just rely on the user to paste.
      // Monaco handles native drag and drop of text quite well by itself if it's plain text.
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Allow dropping
  };

  const monacoLanguage = language === 'c' ? 'cpp' : language;

  if (!activeFile) {
    return (
      <div className="h-full w-full flex flex-col bg-white dark:bg-[#0f172a] transition-colors duration-200">
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center select-none">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl flex items-center justify-center mb-8 border border-indigo-500/20 shadow-[0_0_50px_rgba(99,102,241,0.1)]">
            <Code2 size={48} className="text-indigo-500" />
          </div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 mb-4 tracking-tight">Welcome to CodEase</h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mb-10 text-lg">
            A professional, student-centric coding environment right in your browser.
          </p>
          
          <div className="flex justify-center max-w-sm w-full">
            <button 
              onClick={() => {
                const extMap = { 'javascript': 'js', 'python': 'py', 'java': 'java', 'c': 'c', 'cpp': 'cpp', 'html': 'html', 'css': 'css' };
                createNewFile(`untitled.${extMap[language] || 'txt'}`);
              }}
              className="group flex flex-col items-center p-6 bg-gray-50 dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-white/5 shadow-sm hover:border-indigo-500/50 hover:shadow-indigo-500/10 transition-all cursor-pointer w-full"
            >
              <FilePlus2 size={32} className="text-indigo-500 mb-3 group-hover:scale-110 transition-transform" />
              <span className="text-base font-bold text-gray-700 dark:text-gray-200">New File</span>
              <span className="text-xs text-gray-500 mt-2">Start from scratch</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Generate breadcrumbs from path (assuming paths like src/components/App.js)
  const pathParts = activeFile.split('/');

  return (
    <div className="h-full w-full flex flex-col bg-white dark:bg-[#0f172a]" onKeyDown={handleKeyDown} onDrop={handleDrop} onDragOver={handleDragOver}>
      {/* Breadcrumbs */}
      <div className="flex items-center px-4 py-1.5 bg-gray-50 dark:bg-[#020617] border-b border-gray-200 dark:border-white/5 text-[11px] text-gray-500 font-medium select-none overflow-x-auto no-scrollbar">
        <span>root</span>
        {pathParts.map((part, idx) => (
          <React.Fragment key={idx}>
            <ChevronRight size={12} className="mx-1 opacity-50" />
            <span className={idx === pathParts.length - 1 ? "text-indigo-600 dark:text-indigo-400 font-bold" : ""}>{part}</span>
          </React.Fragment>
        ))}
      </div>
      
      <Tabs />
      
      <div className="flex-1 relative">
        <MonacoEditor
          height="100%"
          beforeMount={(monaco) => defineCustomThemes(monaco)}
          theme={theme === 'light' ? 'light' : theme}
          language={monacoLanguage}
          value={code}
          onChange={(value) => setCode(value || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: editorFont,
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            smoothScrolling: true,
            contextmenu: true,
            padding: { top: 16 },
            wordWrap: 'on',
            renderLineHighlight: 'all',
            roundedSelection: true,
            scrollbar: {
              verticalScrollbarSize: 10,
              horizontalScrollbarSize: 10,
            }
          }}
        />
      </div>
    </div>
  );
};

export default Editor;