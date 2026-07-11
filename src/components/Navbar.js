import React, { useEffect } from 'react';
import { Play, Download, Sun, Moon, Loader2, ChevronDown, Settings, Code2 } from 'lucide-react';
import { useEditor } from '../context/EditorContext';
import { executeCode } from '../services/executeCode';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const Navbar = () => {
  const { code, language, setLanguage, activeFile, isRunning, setIsRunning, setExecutionOutput, setExecutionTime, setAiExplanation, theme, setTheme, editorFont, setEditorFont, vfs, createNewFile, saveActiveFile } = useEditor();

  const handleRun = async () => {
    if (!activeFile) return;
    
    if (['html', 'css'].includes(language)) {
      setExecutionOutput('Web language detected. DevCloud currently supports running Python, Java, C, C++, and JavaScript via Node.');
      return;
    }

    setIsRunning(true);
    setExecutionOutput('Executing...\n');
    setExecutionTime(null);
    setAiExplanation(null); // Clear previous AI explanations
    
    const startTime = performance.now();
    const result = await executeCode(language, code);
    const endTime = performance.now();
    
    if (result.error) {
      setExecutionOutput(`Error: ${result.error}\n`);
    } else {
      setExecutionOutput(result.run?.output || 'No output.');
      setExecutionTime(result.run?.time || ((endTime - startTime) / 1000).toFixed(2));
    }
    setIsRunning(false);
  };

  const handleDownload = async () => {
    const zip = new JSZip();
    
    // Add all files from VFS to the zip
    Object.keys(vfs).forEach(filename => {
      zip.file(filename, vfs[filename]);
    });
    
    try {
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, "DevCloud-Project.zip");
    } catch (err) {
      console.error("Error generating zip:", err);
      alert("Failed to download project.");
    }
  };

  // Keyboard shortcut for Run (Ctrl+Enter)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleRun]);

  return (
    <nav className="h-14 border-b border-gray-300 dark:border-white/5 flex items-center justify-between px-6 bg-white/80 dark:bg-[#111827]/80 backdrop-blur-xl select-none transition-colors duration-200 z-50 relative">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)] text-white">
            <Code2 size={18} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-gray-800 dark:text-theme-fg tracking-tight mr-4">
            CodEase
          </span>
        </div>

        {/* Menu Options */}
        <div className="flex items-center gap-2">
          {/* File Menu */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-gray-600 dark:text-theme-fg/80 font-semibold px-2 py-1 text-sm hover:text-indigo-500 transition-colors rounded">
              File <ChevronDown size={12} className="opacity-50" />
            </button>
            <div className="absolute top-full left-0 mt-1 hidden group-hover:flex flex-col bg-white dark:bg-[#111827] shadow-xl border border-gray-200 dark:border-white/10 rounded-md py-1 w-40 z-[100]">
              <button onClick={() => { const name = prompt('File name:'); if(name) createNewFile(name); }} className="text-left px-4 py-1.5 text-sm text-gray-700 dark:text-theme-fg/90 hover:bg-gray-100 dark:hover:bg-white/5">New File</button>
              <button onClick={saveActiveFile} className="text-left px-4 py-1.5 text-sm text-gray-700 dark:text-theme-fg/90 hover:bg-gray-100 dark:hover:bg-white/5">Save <span className="float-right text-xs opacity-50">Ctrl+S</span></button>
              <div className="my-1 border-t border-gray-200 dark:border-white/5"></div>
              <button onClick={handleDownload} className="text-left px-4 py-1.5 text-sm text-gray-700 dark:text-theme-fg/90 hover:bg-gray-100 dark:hover:bg-white/5">Export ZIP</button>
            </div>
          </div>

          {/* Edit Menu */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-gray-600 dark:text-theme-fg/80 font-semibold px-2 py-1 text-sm hover:text-indigo-500 transition-colors rounded">
              Edit <ChevronDown size={12} className="opacity-50" />
            </button>
            <div className="absolute top-full left-0 mt-1 hidden group-hover:flex flex-col bg-white dark:bg-[#111827] shadow-xl border border-gray-200 dark:border-white/10 rounded-md py-1 w-48 z-[100]">
              <button className="text-left px-4 py-1.5 text-sm text-gray-400 dark:text-gray-600 cursor-not-allowed">Undo <span className="float-right text-xs opacity-50">Ctrl+Z</span></button>
              <button className="text-left px-4 py-1.5 text-sm text-gray-400 dark:text-gray-600 cursor-not-allowed">Redo <span className="float-right text-xs opacity-50">Ctrl+Y</span></button>
              <div className="my-1 border-t border-gray-200 dark:border-white/5"></div>
              <button className="text-left px-4 py-1.5 text-sm text-gray-400 dark:text-gray-600 cursor-not-allowed">Cut <span className="float-right text-xs opacity-50">Ctrl+X</span></button>
              <button className="text-left px-4 py-1.5 text-sm text-gray-400 dark:text-gray-600 cursor-not-allowed">Copy <span className="float-right text-xs opacity-50">Ctrl+C</span></button>
              <button className="text-left px-4 py-1.5 text-sm text-gray-400 dark:text-gray-600 cursor-not-allowed">Paste <span className="float-right text-xs opacity-50">Ctrl+V</span></button>
            </div>
          </div>

          {/* Language Selector */}
          <select 
            value={language}
            onChange={(e) => {
              const lang = e.target.value;
              setLanguage(lang);
              if (!activeFile) {
                const extMap = { 'javascript': 'js', 'python': 'py', 'java': 'java', 'c': 'c', 'cpp': 'cpp', 'html': 'html', 'css': 'css' };
                createNewFile(`untitled.${extMap[lang]}`);
              }
            }}
            className="ml-2 bg-gray-100 dark:bg-[#0f172a] border border-gray-300 dark:border-white/10 text-gray-800 dark:text-theme-fg text-xs font-semibold rounded px-2 py-1 focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
            title="Select Language"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="c">C</option>
            <option value="cpp">C++</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={handleRun} 
          disabled={isRunning || !activeFile}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-lg ${
            !activeFile ? 'bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-800 dark:text-gray-500 shadow-none' :
            isRunning ? 'bg-indigo-500/50 text-white cursor-wait' : 
            'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20 hover:shadow-indigo-500/40'
          }`} 
          title="Run Code (Ctrl+Enter)"
        >
          {isRunning ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Play size={14} fill="currentColor" />
          )}
          {isRunning ? 'RUNNING...' : 'RUN CODE'}
        </button>

        <div className="w-[1px] h-6 bg-gray-300 dark:bg-white/10" />

        <button 
          onClick={handleDownload} 
          className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg text-gray-600 dark:text-theme-fg/80 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors border border-transparent dark:hover:border-white/5"
          title="Download Project as .zip"
        >
          <Download size={14} /> EXPORT
        </button>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button 
          onClick={() => setTheme(theme === 'dark' || theme === 'vs-dark' ? 'light' : 'vs-dark')} 
          className="p-2 rounded-xl bg-gray-50 dark:bg-[#020617] text-gray-500 hover:text-gray-800 dark:hover:text-theme-fg border border-gray-200 dark:border-white/10 transition-colors" 
          title="Toggle Theme"
        >
          {theme === 'dark' || theme === 'vs-dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        {/* Appearance Settings */}
        <div className="relative group">
          <button 
            className="p-2 rounded-xl bg-gray-50 dark:bg-[#020617] text-gray-500 hover:text-gray-800 dark:hover:text-theme-fg border border-gray-200 dark:border-white/10 transition-colors flex items-center gap-1"
            title="Appearance Settings"
          >
            <Settings size={16} />
          </button>
          <div className="absolute top-full right-0 hidden group-hover:block z-[100] pt-2">
            <div className="bg-white dark:bg-[#111827] shadow-xl border border-gray-200 dark:border-white/10 rounded-md py-3 px-4 w-56">
              <div className="mb-3">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Editor Theme</label>
                <select 
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full bg-gray-100 dark:bg-[#0f172a] border border-gray-300 dark:border-white/10 text-gray-800 dark:text-theme-fg text-sm rounded p-1.5 focus:outline-none"
                >
                  <optgroup label="Default">
                    <option value="vs-dark">Dark (Default)</option>
                    <option value="light">Light</option>
                    <option value="hc-black">High Contrast</option>
                  </optgroup>
                  <optgroup label="Popular Dark">
                    <option value="dracula">Dracula Official</option>
                    <option value="one-dark-pro">One Dark Pro</option>
                    <option value="tokyo-night">Tokyo Night</option>
                    <option value="catppuccin-mocha">Catppuccin Mocha</option>
                    <option value="nord">Nord</option>
                    <option value="monokai-pro">Monokai Pro</option>
                    <option value="ayu-mirage">Ayu Mirage</option>
                  </optgroup>
                  <optgroup label="Aesthetic & Vibrant">
                    <option value="synthwave-84">SynthWave '84</option>
                    <option value="shades-of-purple">Shades of Purple</option>
                    <option value="cobalt2">Cobalt2</option>
                  </optgroup>
                  <optgroup label="Light & Minimalist">
                    <option value="github-light">GitHub Theme</option>
                    <option value="bluloco-light">Bluloco Light</option>
                  </optgroup>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Programming Font</label>
                <select 
                  value={editorFont}
                  onChange={(e) => setEditorFont(e.target.value)}
                  className="w-full bg-gray-100 dark:bg-[#0f172a] border border-gray-300 dark:border-white/10 text-gray-800 dark:text-theme-fg text-sm rounded p-1.5 focus:outline-none"
                >
                  <option value="'JetBrains Mono', 'Fira Code', monospace">JetBrains Mono</option>
                  <option value="'Fira Code', monospace">Fira Code</option>
                  <option value="'Source Code Pro', monospace">Source Code Pro</option>
                  <option value="Consolas, 'Courier New', monospace">Consolas</option>
                  <option value="'Cascadia Code', monospace">Cascadia Code</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;