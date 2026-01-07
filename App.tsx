import React, { useState, useRef } from 'react';
import { analyzeAlgorithm, createChatSession } from './services/geminiService';
import Visualizer from './components/Visualizer';
import ChatInterface from './components/ChatInterface';
import { AnalysisResult, AnalysisStatus } from './types';
import { Chat } from '@google/genai';

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  // Force re-render of ChatInterface by changing key when session changes
  const [chatSessionKey, setChatSessionKey] = useState(0);

  const handleAnalyze = async () => {
    if (!input.trim()) return;

    setStatus(AnalysisStatus.LOADING);
    setError(null);
    setResult(null);
    chatSessionRef.current = null; // Reset chat

    try {
      const data = await analyzeAlgorithm(input);
      setResult(data);
      
      // Initialize chat with new context
      chatSessionRef.current = createChatSession({ input, result: data });
      setChatSessionKey(prev => prev + 1);

      setStatus(AnalysisStatus.SUCCESS);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.metaKey) {
      handleAnalyze();
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 selection:bg-cyan-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-8 md:py-16">
        
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent pb-2">
            Big-O Visualizer
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Understand algorithm efficiency instantly. Enter your code or a question to see a real-time visualization of its performance.
          </p>
        </header>

        {/* Input Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Card */}
          <div className={`col-span-1 lg:col-span-${result ? '5' : '8 lg:col-start-3'} transition-all duration-500`}>
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-1 shadow-2xl h-full">
              <div className="bg-slate-900 rounded-xl p-4 md:p-6 h-full flex flex-col">
                <label htmlFor="code-input" className="block text-sm font-medium text-slate-400 mb-3">
                  Input Code or Question
                </label>
                <textarea
                  id="code-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="e.g., Is a hash map faster than a list for lookups?&#10;OR paste a Python function..."
                  className="w-full flex-grow min-h-[12rem] md:min-h-[16rem] bg-slate-950 text-slate-200 border border-slate-700 rounded-lg p-4 font-mono text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none resize-y placeholder-slate-600 leading-relaxed"
                />
                
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xs text-slate-500 hidden md:block">Press <code className="bg-slate-800 px-1 py-0.5 rounded border border-slate-700">Cmd + Enter</code> to analyze</span>
                  <button
                    onClick={handleAnalyze}
                    disabled={status === AnalysisStatus.LOADING || !input.trim()}
                    className={`
                      px-6 py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center gap-2
                      ${status === AnalysisStatus.LOADING 
                        ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white shadow-lg hover:shadow-cyan-500/25'}
                    `}
                  >
                    {status === AnalysisStatus.LOADING ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Visualize Complexity
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>

                {/* Examples (Shown inside the card if no result yet) */}
                {!result && (
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-up">
                    <button 
                      onClick={() => setInput("def find_duplicate(nums):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] == nums[j]:\n                return nums[i]\n    return -1")}
                      className="text-left p-4 rounded-xl border border-slate-700/50 bg-slate-800/50 hover:bg-slate-800 hover:border-cyan-500/50 transition-all group"
                    >
                      <h3 className="text-cyan-400 font-medium mb-1 group-hover:text-cyan-300">Nested Loops Example</h3>
                      <p className="text-slate-500 text-xs">Visualize O(n²) bubble sort or duplicate finding logic.</p>
                    </button>
                    <button 
                      onClick={() => setInput("Why is accessing an array index faster than searching a linked list?")}
                      className="text-left p-4 rounded-xl border border-slate-700/50 bg-slate-800/50 hover:bg-slate-800 hover:border-purple-500/50 transition-all group"
                    >
                      <h3 className="text-purple-400 font-medium mb-1 group-hover:text-purple-300">Data Structure Query</h3>
                      <p className="text-slate-500 text-xs">Compare Array O(1) access vs Linked List O(n) traversal.</p>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Visualization Result & Chat */}
          {result && (
            <div className="col-span-1 lg:col-span-7 space-y-6">
              <Visualizer data={result} />
              
              {chatSessionRef.current && (
                <ChatInterface 
                  key={chatSessionKey} 
                  chatSession={chatSessionRef.current} 
                />
              )}
            </div>
          )}

          {/* Error State */}
          {status === AnalysisStatus.ERROR && (
            <div className="col-span-1 lg:col-span-12 mt-4 p-4 bg-rose-900/20 border border-rose-900/50 text-rose-300 rounded-lg text-center">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;