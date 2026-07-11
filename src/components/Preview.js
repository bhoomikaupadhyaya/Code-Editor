import React from 'react';
import { Trash2 } from 'lucide-react';
import { useEditor } from '../context/EditorContext';

const Preview = () => {
  const { code, language, executionOutput, isRunning, setExecutionOutput } = useEditor();
  
  const isWebLanguage = language === 'html' || language === 'css';

  const renderWebPreview = () => {
    const srcDoc = language === 'css' 
      ? `<html><head><style>${code}</style></head><body><h1>CSS Preview Active</h1><p>Add HTML to see it styled.</p></body></html>`
      : code;

    return (
      <iframe
        srcDoc={srcDoc}
        title="preview"
        sandbox="allow-scripts"
        frameBorder="0"
        width="100%"
        height="100%"
        className="bg-white"
      />
    );
  };

  const renderTerminalOutput = () => {
    const isError = executionOutput.toLowerCase().includes('error') || executionOutput.toLowerCase().includes('exception');
    
    return (
      <div className="h-full w-full bg-white dark:bg-[#1e1e1e] text-gray-800 dark:text-gray-300 font-mono text-sm p-4 overflow-y-auto transition-colors duration-200">
        <div className="flex items-center justify-between mb-4 border-b border-gray-200 dark:border-gray-700 pb-2 select-none">
          <div className="flex items-center gap-3">
            <span className="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">Output Console</span>
            {isRunning && <span className="text-green-500 dark:text-green-400 animate-pulse text-xs">Running...</span>}
          </div>
          <button 
            onClick={() => setExecutionOutput('')}
            className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50 dark:hover:bg-red-500/10"
            title="Clear Output"
          >
            <Trash2 size={14} />
          </button>
        </div>
        <pre className={`whitespace-pre-wrap font-mono text-sm ${isError ? 'text-red-600 dark:text-red-400 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}>
          {executionOutput || 'No output yet. Click Run to execute code.'}
        </pre>
      </div>
    );
  };

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border border-gray-300 dark:border-white/10 flex flex-col shadow-inner transition-colors duration-200">
      {isWebLanguage ? renderWebPreview() : renderTerminalOutput()}
    </div>
  );
};

export default Preview;