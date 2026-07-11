import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const EditorContext = createContext();

const defaultVfs = {
  "main.py": "print('Welcome to DevCloud Elite!')\n\n# Try running this code",
  "script.js": "console.log('JavaScript is ready!');\n\nfor (let i = 0; i < 3; i++) {\n  console.log(`Loop ${i}`);\n}",
  "index.html": "<!DOCTYPE html>\n<html>\n<head>\n  <title>DevCloud</title>\n</head>\n<body>\n  <h1>Hello Student!</h1>\n</body>\n</html>"
};

export const EditorProvider = ({ children }) => {
  // Virtual File System
  const [vfs, setVfs] = useLocalStorage('vfs', defaultVfs);
  
  const [activeFile, setActiveFile] = useState(null); // string path, e.g. "main.py"
  const [openFiles, setOpenFiles] = useState([]); // array of string paths
  
  const [unsavedFiles, setUnsavedFiles] = useState(new Set());
  
  const [language, setLanguage] = useState('javascript');
  const [executionOutput, setExecutionOutput] = useState('');
  const [executionTime, setExecutionTime] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [theme, setTheme] = useLocalStorage('editor-theme', 'vs-dark'); // vs-dark, light, hc-black
  const [minimapEnabled, setMinimapEnabled] = useLocalStorage('editor-minimap', false);
  const [editorFont, setEditorFont] = useLocalStorage('editor-font', "'JetBrains Mono', 'Fira Code', monospace");
  const [aiExplanation, setAiExplanation] = useState(null);

  const code = activeFile && vfs[activeFile] !== undefined ? vfs[activeFile] : '';

  const setCode = useCallback((newCode) => {
    if (activeFile) {
      setVfs(prev => ({ ...prev, [activeFile]: newCode }));
      setUnsavedFiles(prev => {
        const newSet = new Set(prev);
        newSet.add(activeFile);
        return newSet;
      });
    }
  }, [activeFile, setVfs]);

  const selectFile = useCallback((path) => {
    setActiveFile(path);
    
    setOpenFiles(prev => {
      if (!prev.includes(path)) {
        return [...prev, path];
      }
      return prev;
    });
    
    const ext = path.split('.').pop().toLowerCase();
    const langMap = {
      'js': 'javascript', 'jsx': 'javascript', 'ts': 'typescript', 'tsx': 'typescript',
      'py': 'python', 'java': 'java', 'c': 'c', 'cpp': 'cpp', 'cc': 'cpp', 'h': 'cpp',
      'html': 'html', 'css': 'css', 'json': 'json', 'md': 'markdown'
    };
    if (langMap[ext]) setLanguage(langMap[ext]);
    
  }, []);

  const closeFile = useCallback((path) => {
    const newOpenFiles = openFiles.filter(f => f !== path);
    setOpenFiles(newOpenFiles);
    
    if (activeFile === path) {
      if (newOpenFiles.length > 0) {
        selectFile(newOpenFiles[newOpenFiles.length - 1]);
      } else {
        setActiveFile(null);
        setLanguage('javascript');
      }
    }
  }, [openFiles, activeFile, selectFile]);

  const saveActiveFile = useCallback(() => {
    if (activeFile) {
      // In VFS, it's already "saved" in localStorage immediately when editing (via setVfs).
      // We just need to clear the unsaved state.
      setUnsavedFiles(prev => {
        const newSet = new Set(prev);
        newSet.delete(activeFile);
        return newSet;
      });
      return true;
    }
    return false;
  }, [activeFile]);

  const createNewFile = useCallback((filename, initialContent = '') => {
    if (vfs[filename] !== undefined) {
      alert('File already exists!');
      return false;
    }
    setVfs(prev => ({ ...prev, [filename]: initialContent }));
    selectFile(filename);
    return true;
  }, [vfs, setVfs, selectFile]);

  const deleteFile = useCallback((filename) => {
    if (window.confirm(`Are you sure you want to delete ${filename}?`)) {
      setVfs(prev => {
        const newVfs = { ...prev };
        delete newVfs[filename];
        return newVfs;
      });
      closeFile(filename);
    }
  }, [setVfs, closeFile]);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (unsavedFiles.size > 0) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [unsavedFiles]);

  const contextValue = useMemo(() => ({
    vfs, setVfs,
    activeFile, setActiveFile,
    openFiles, setOpenFiles,
    code, setCode,
    selectFile, closeFile,
    unsavedFiles, saveActiveFile,
    createNewFile, deleteFile,
    language, setLanguage,
    executionOutput, setExecutionOutput,
    executionTime, setExecutionTime,
    isRunning, setIsRunning,
    theme, setTheme,
    minimapEnabled, setMinimapEnabled,
    editorFont, setEditorFont,
    aiExplanation, setAiExplanation
  }), [
    vfs, setVfs, activeFile, openFiles, code, setCode, selectFile, closeFile, 
    unsavedFiles, saveActiveFile, createNewFile, deleteFile, language, 
    executionOutput, executionTime, isRunning, theme, setTheme, 
    minimapEnabled, setMinimapEnabled, editorFont, setEditorFont, aiExplanation
  ]);

  return (
    <EditorContext.Provider value={contextValue}>
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => useContext(EditorContext);