import React, { useState } from 'react';
import { FileCode, FolderOpen, Plus, Trash2, Library } from 'lucide-react';
import { useEditor } from '../context/EditorContext';

const Sidebar = () => {
  const { vfs, setVfs, activeFile, selectFile, unsavedFiles, createNewFile, deleteFile } = useEditor();
  const [showSnippets, setShowSnippets] = useState(false);

  const files = Object.keys(vfs).sort();

  const handleNewFile = () => {
    const filename = prompt('Enter file name (e.g., script.js):');
    if (filename) {
      createNewFile(filename);
    }
  };

  const handleOpenFolder = async () => {
    try {
      const dirHandle = await window.showDirectoryPicker();
      const newFiles = {};
      for await (const entry of dirHandle.values()) {
        if (entry.kind === 'file') {
          const file = await entry.getFile();
          const text = await file.text();
          newFiles[entry.name] = text;
        }
      }
      setVfs(prev => ({ ...prev, ...newFiles }));
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Error opening folder:', err);
      }
    }
  };

  const snippets = [
    { name: 'For Loop (JS)', code: 'for (let i = 0; i < array.length; i++) {\n  const element = array[i];\n  \n}' },
    { name: 'Function (JS)', code: 'function myFunction() {\n  \n}' },
    { name: 'Print (Python)', code: 'print("Hello World")' },
    { name: 'Main (C++)', code: '#include <iostream>\n\nint main() {\n  std::cout << "Hello World!" << std::endl;\n  return 0;\n}' }
  ];

  const handleDragStart = (e, code) => {
    e.dataTransfer.setData('text/plain', code);
  };

  return (
    <div className="w-64 bg-gray-50 dark:bg-[#020617] border-r border-gray-200 dark:border-white/10 flex flex-col h-full select-none transition-colors duration-200">
      <div className="p-4 flex items-center justify-between text-[10px] font-black text-gray-500 uppercase tracking-widest border-b border-gray-200 dark:border-white/10">
        <span>{showSnippets ? 'Snippets' : 'Explorer'}</span>
        <div className="flex gap-2 text-gray-400">
          <button onClick={() => setShowSnippets(!showSnippets)} className={`hover:text-indigo-500 transition-colors ${showSnippets ? 'text-indigo-500' : ''}`} title="Toggle Snippets">
            <Library size={14} />
          </button>
          {!showSnippets && (
            <>
              <button onClick={handleOpenFolder} className="hover:text-indigo-500 transition-colors" title="Import Folder">
                <FolderOpen size={14} />
              </button>
              <button onClick={handleNewFile} className="hover:text-indigo-500 transition-colors" title="New File">
                <Plus size={14} />
              </button>
            </>
          )}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-2">
        {showSnippets ? (
          <div className="px-3 space-y-2">
            <p className="text-xs text-gray-500 mb-4 px-1">Drag and drop snippets into the editor.</p>
            {snippets.map((snip, idx) => (
              <div 
                key={idx} 
                draggable
                onDragStart={(e) => handleDragStart(e, snip.code)}
                className="p-2 text-sm text-gray-700 dark:text-theme-fg bg-white dark:bg-[#0f172a] rounded border border-gray-200 dark:border-white/5 cursor-grab hover:border-indigo-500/50 transition-colors"
              >
                {snip.name}
              </div>
            ))}
          </div>
        ) : (
          files.length > 0 ? (
            files.map((filename) => {
              const isActive = activeFile === filename;
              const isUnsaved = unsavedFiles.has(filename);
              
              const isJs = filename.endsWith('.js') || filename.endsWith('.jsx');
              const isPy = filename.endsWith('.py');
              const isJava = filename.endsWith('.java');
              const isCpp = filename.endsWith('.cpp') || filename.endsWith('.c');
              const isHtml = filename.endsWith('.html');
              
              let iconColor = "text-gray-500 dark:text-gray-400";
              if (isJs) iconColor = "text-yellow-500";
              else if (isPy) iconColor = "text-blue-500";
              else if (isJava) iconColor = "text-orange-500";
              else if (isCpp) iconColor = "text-indigo-500";
              else if (isHtml) iconColor = "text-orange-600";

              return (
                <div 
                  key={filename}
                  className={`flex items-center justify-between py-1.5 px-4 cursor-pointer text-sm group transition-colors ${isActive ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-r-2 border-indigo-500' : 'text-gray-600 dark:text-theme-fg/80 hover:bg-gray-200 dark:hover:bg-white/5 border-r-2 border-transparent'}`}
                  onClick={() => selectFile(filename)}
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <FileCode size={14} className={iconColor} />
                    <span className="truncate">{filename}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {isUnsaved && <div className="w-2 h-2 rounded-full bg-indigo-500 opacity-80 flex-shrink-0" />}
                    <button 
                      onClick={(e) => { e.stopPropagation(); deleteFile(filename); }}
                      className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-4 text-center">
              <p className="text-xs text-gray-500 mb-4">No files yet.</p>
              <button 
                onClick={handleOpenFolder}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-md text-xs font-bold transition-all w-full flex items-center justify-center gap-2 mb-2"
              >
                <FolderOpen size={14} /> Import Folder
              </button>
              <button 
                onClick={handleNewFile}
                className="bg-gray-200 hover:bg-gray-300 dark:bg-white/5 dark:hover:bg-white/10 text-gray-700 dark:text-theme-fg/90 px-4 py-2 rounded-md text-xs font-bold transition-all w-full flex items-center justify-center gap-2"
              >
                <Plus size={14} /> New File
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Sidebar;