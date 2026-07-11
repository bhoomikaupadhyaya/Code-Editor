// Map languages to Judge0 language IDs
const JUDGE0_LANG_MAP = {
  'javascript': 93, // Node.js 18.15.0
  'python': 71,     // Python 3.8.1
  'java': 62,       // Java (OpenJDK 13.0.1)
  'c': 50,          // C (GCC 9.2.0)
  'cpp': 54         // C++ (GCC 9.2.0)
};

export const executeCode = async (language, sourceCode) => {
  const languageId = JUDGE0_LANG_MAP[language];
  
  if (!languageId) {
    return { error: `Language ${language} not supported for remote execution.` };
  }

  // NOTE: For a real production app, use an authenticated proxy.
  // We use the free public Judge0 CE proxy which is often rate limited.
  // Consider providing your own RapidAPI key here.
  const API_KEY = process.env.REACT_APP_RAPIDAPI_KEY || 'dummy_key';
  const HOST = 'judge0-ce.p.rapidapi.com';
  
  try {
    const response = await fetch(`https://${HOST}/submissions?base64_encoded=false&wait=true`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': API_KEY,
        'X-RapidAPI-Host': HOST
      },
      body: JSON.stringify({
        source_code: sourceCode,
        language_id: languageId,
      }),
    });

    if (response.status === 403 || response.status === 401) {
       // Mock fallback if rapidAPI key is invalid or not provided
       await new Promise(r => setTimeout(r, 1000));
       return { 
         run: { 
           output: `[MOCKED EXECUTION] Judge0 API key is missing or invalid.\n\nCode output would appear here.\nLength of code: ${sourceCode.length} chars.`,
           time: "0.01"
         }
       };
    }

    const data = await response.json();
    
    if (data.compile_output) {
       return { error: data.compile_output };
    }
    
    return {
      run: {
        output: data.stdout || data.stderr || 'No output.',
        stderr: data.stderr,
        time: data.time
      }
    };
  } catch (error) {
    console.error('Error executing code:', error);
    return { error: 'Failed to connect to execution server.' };
  }
};
