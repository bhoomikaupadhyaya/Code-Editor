import React, { useState } from 'react';
import { Terminal as TerminalIcon, Cpu, Clock, AlertTriangle, Sparkles, X } from 'lucide-react';
import { useEditor } from '../context/EditorContext';

const Terminal = () => {
  const { executionOutput, isRunning, executionTime, aiExplanation, setAiExplanation } = useEditor();
  const [activeTab, setActiveTab] = useState('output'); // 'output' or 'ai'

  const hasError = executionOutput && executionOutput.toLowerCase().includes('error');

  const requestAiHelp = () => {
    setActiveTab('ai');
    setAiExplanation("Analyzing your error...\n\nIt looks like you have a syntax error or a missing variable. In programming, you must declare variables before using them, and ensure all brackets are matched properly. Try checking line 5 in your code!");
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-[#0f172a] text-gray-800 dark:text-theme-fg font-mono text-sm border-t md:border-t-0 md:border-l border-gray-200 dark:border-white/10 select-none transition-colors duration-200">
      <div className="flex items-center justify-between bg-gray-50 dark:bg-[#020617] px-4 py-2 border-b border-gray-200 dark:border-white/10 transition-colors duration-200">
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab('output')}
            className={`flex items-center gap-2 pb-1 border-b-2 transition-colors ${activeTab === 'output' ? 'border-indigo-500 text-indigo-600 dark:text-white' : 'border-transparent text-gray-500 dark:text-theme-fg/70 dark:hover:text-theme-fg'}`}
          >
            <TerminalIcon size={14} /> Output
          </button>
          <button 
            onClick={() => setActiveTab('ai')}
            className={`flex items-center gap-2 pb-1 border-b-2 transition-colors ${activeTab === 'ai' ? 'border-purple-500 text-purple-600 dark:text-white' : 'border-transparent text-gray-500 dark:text-theme-fg/70 dark:hover:text-theme-fg'} ${hasError && activeTab !== 'ai' ? 'animate-pulse text-purple-400' : ''}`}
          >
            <Sparkles size={14} className={activeTab === 'ai' ? "text-purple-500" : ""} /> AI Explainer
          </button>
        </div>
        
        {executionTime && activeTab === 'output' && (
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Clock size={12} /> {executionTime}s</span>
            <span className="flex items-center gap-1"><Cpu size={12} /> OK</span>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 relative no-scrollbar selection:bg-indigo-500/30">
        {activeTab === 'output' ? (
          isRunning ? (
            <div className="flex items-center justify-center h-full text-indigo-400 animate-pulse gap-2">
              <div className="w-4 h-4 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
              Executing Code...
            </div>
          ) : executionOutput ? (
            <div>
              <pre className={`whitespace-pre-wrap font-mono text-sm ${hasError ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                {executionOutput}
              </pre>
              {hasError && (
                <button 
                  onClick={requestAiHelp}
                  className="mt-4 flex items-center gap-2 bg-purple-500/20 text-purple-400 px-4 py-2 rounded-lg border border-purple-500/30 hover:bg-purple-500/30 transition-all font-sans font-medium"
                >
                  <AlertTriangle size={16} /> Explain this error
                </button>
              )}
            </div>
          ) : (
            <div className="text-gray-600 flex items-center justify-center h-full italic">
              Run your code to see output here.
            </div>
          )
        ) : (
          // AI Explainer Panel
          <div className="h-full flex flex-col font-sans">
            {!aiExplanation ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                <Sparkles size={32} className="text-purple-500 mb-4 opacity-50" />
                <p>Run your code. If you encounter an error,<br/>the AI Explainer will help you fix it.</p>
              </div>
            ) : (
              <div className="bg-purple-900/20 border border-purple-500/20 rounded-xl p-4 text-purple-100 flex-1 overflow-y-auto">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-purple-500/20">
                  <span className="font-bold text-purple-400 flex items-center gap-2"><Sparkles size={16} /> Tutor AI</span>
                  <button onClick={() => setAiExplanation(null)} className="text-purple-400/50 hover:text-purple-400"><X size={14} /></button>
                </div>
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-purple-200/80">
                  {aiExplanation}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Terminal;
