export const openDirectory = async () => {
  try {
    const dirHandle = await window.showDirectoryPicker({
      mode: 'readwrite',
    });
    return await getFilesAndFolders(dirHandle);
  } catch (error) {
    if (error.name !== 'AbortError') {
      console.error('Error opening directory:', error);
    }
    return null;
  }
};

const getFilesAndFolders = async (dirHandle, path = '') => {
  const entries = [];
  for await (const entry of dirHandle.values()) {
    if (entry.kind === 'file') {
      entries.push({
        name: entry.name,
        type: 'file',
        path: `${path}/${entry.name}`,
        handle: entry,
      });
    } else if (entry.kind === 'directory') {
      entries.push({
        name: entry.name,
        type: 'folder',
        path: `${path}/${entry.name}`,
        handle: entry,
        children: await getFilesAndFolders(entry, `${path}/${entry.name}`),
      });
    }
  }
  
  // Sort folders first, then files
  return entries.sort((a, b) => {
    if (a.type === b.type) {
      return a.name.localeCompare(b.name);
    }
    return a.type === 'folder' ? -1 : 1;
  });
};

export const readFile = async (fileHandle) => {
  try {
    const file = await fileHandle.getFile();
    const content = await file.text();
    return content;
  } catch (error) {
    console.error('Error reading file:', error);
    return null;
  }
};

export const saveFile = async (fileHandle, content) => {
  try {
    const writable = await fileHandle.createWritable();
    await writable.write(content);
    await writable.close();
    return true;
  } catch (error) {
    console.error('Error saving file:', error);
    return false;
  }
};

export const createNewFileInDirectory = async (dirHandle, filename) => {
  try {
    const fileHandle = await dirHandle.getFileHandle(filename, { create: true });
    return fileHandle;
  } catch (error) {
    console.error('Error creating new file:', error);
    return null;
  }
};

export const createNewFolderInDirectory = async (dirHandle, foldername) => {
  try {
    const newDirHandle = await dirHandle.getDirectoryHandle(foldername, { create: true });
    return newDirHandle;
  } catch (error) {
    console.error('Error creating new folder:', error);
    return null;
  }
};

export const downloadFile = (filename, content) => {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
