import React from 'react';
import { X, FileCode } from 'lucide-react';
import { useEditor } from '../context/EditorContext';

const Tabs = () => {
  const { openFiles, activeFile, selectFile, closeFile, unsavedFiles } = useEditor();

  if (openFiles.length === 0) return null;

  return (
    <div className="flex bg-gray-100 dark:bg-[#0f172a] border-b border-gray-300 dark:border-white/5 overflow-x-auto no-scrollbar select-none transition-colors duration-200">
      {openFiles.map(filename => {
        const isActive = activeFile === filename;
        const isUnsaved = unsavedFiles.has(filename);

        const isJs = filename.endsWith('.js') || filename.endsWith('.jsx');
        const isPy = filename.endsWith('.py');
        const isJava = filename.endsWith('.java');
        const isCpp = filename.endsWith('.cpp') || filename.endsWith('.c');
        const isHtml = filename.endsWith('.html');
        
        let iconColor = "text-gray-400";
        if (isJs) iconColor = "text-yellow-500";
        else if (isPy) iconColor = "text-blue-500";
        else if (isJava) iconColor = "text-orange-500";
        else if (isCpp) iconColor = "text-indigo-500";
        else if (isHtml) iconColor = "text-orange-600";

        return (
          <div
            key={filename}
            onClick={() => selectFile(filename)}
            className={`
              flex items-center gap-2 px-4 py-2 min-w-max cursor-pointer border-r border-gray-300 dark:border-white/5 transition-colors text-sm
              ${isActive 
                ? 'bg-white dark:bg-[#020617] text-indigo-600 dark:text-indigo-400 border-t-2 border-t-indigo-500' 
                : 'bg-gray-50 dark:bg-[#111827] text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/5 border-t-2 border-t-transparent'}
            `}
          >
            <FileCode size={14} className={iconColor} />
            <span>{filename}</span>
            {isUnsaved && <div className="w-2 h-2 rounded-full bg-indigo-500 ml-1" />}
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                closeFile(filename);
              }}
              className={`p-0.5 rounded-md ml-2 opacity-50 hover:opacity-100 hover:bg-gray-300 dark:hover:bg-white/10 transition-colors ${isActive ? 'opacity-100' : ''}`}
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Tabs;
