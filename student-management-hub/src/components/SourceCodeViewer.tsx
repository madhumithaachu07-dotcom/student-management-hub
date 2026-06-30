/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PYTHON_PROJECT_FILES } from '../data';
import { FileCode, Download, Copy, Check, FolderOpen, Info } from 'lucide-react';

export default function SourceCodeViewer() {
  const [activeTab, setActiveTab] = useState('main.py');
  const [copied, setCopied] = useState(false);

  const activeFile = PYTHON_PROJECT_FILES.find(f => f.name === activeTab) || PYTHON_PROJECT_FILES[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = (fileName: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    // Download files individually as a zip is complex without JSZip, 
    // but downloading them sequentially or giving a clear copy is awesome!
    // Let's download each of the 6 files sequentially! That is super clean and works instantly!
    PYTHON_PROJECT_FILES.forEach(file => {
      handleDownloadFile(file.name, file.code);
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1 font-sans">
      
      {/* File Tree Left Rail */}
      <div className="lg:col-span-3 bg-white p-5 rounded-lg border border-[#e2e8f0] flex flex-col justify-between">
        <div>
          <h4 className="font-semibold text-slate-800 text-sm flex items-center gap-2 mb-4 uppercase tracking-wider text-[11px]">
            <FolderOpen size={15} className="text-[#1e40af]" />
            Project File Tree
          </h4>
          <p className="text-[11px] text-slate-500 mb-4 leading-relaxed font-sans">
            These modular Python files satisfy college specs. Toggle between them to read or download.
          </p>

          <nav className="space-y-1.5">
            {PYTHON_PROJECT_FILES.map((file) => (
              <button
                key={file.name}
                onClick={() => {
                  setActiveTab(file.name);
                }}
                className={`w-full text-left p-2.5 rounded-[6px] font-mono text-xs flex items-center gap-2.5 transition-all cursor-pointer ${
                  activeTab === file.name
                    ? 'bg-blue-50 text-blue-700 font-bold border-l-4 border-[#3b82f6] pl-2'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-l-4 border-transparent'
                }`}
              >
                <FileCode size={14} className={activeTab === file.name ? 'text-[#3b82f6]' : 'text-slate-400'} />
                {file.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-6 border-t border-[#e2e8f0] pt-5 space-y-3">
          <button
            onClick={handleDownloadAll}
            className="w-full bg-[#1e40af] hover:bg-blue-700 text-white text-xs font-semibold py-2.5 rounded-[6px] flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs uppercase tracking-wider text-[11px]"
          >
            <Download size={13} /> Download All Files
          </button>
          
          <div className="bg-amber-50 border border-amber-100 rounded-[6px] p-3 text-[11px] text-amber-800 flex items-start gap-1.5 leading-relaxed">
            <Info size={14} className="shrink-0 mt-0.5" />
            <span>
              <strong>Note:</strong> Since Tkinter and SQLite3 are core modules, this codebase requires <strong>no pip installs</strong>. Just run <code>python main.py</code>!
            </span>
          </div>
        </div>
      </div>

      {/* Editor Viewer Right Panel */}
      <div className="lg:col-span-9 bg-slate-900 rounded-lg shadow-sm border border-slate-800 flex flex-col overflow-hidden h-[540px]">
        {/* Editor Top Control Bar */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block" />
            <span className="text-xs text-slate-400 font-mono ml-3 font-semibold">{activeFile.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 px-3 py-1.5 rounded-[6px] text-xs font-mono flex items-center gap-1.5 cursor-pointer transition-colors border border-slate-700"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy Code</span>
                </>
              )}
            </button>

            <button
              onClick={() => handleDownloadFile(activeFile.name, activeFile.code)}
              className="bg-[#3b82f6] hover:bg-blue-600 text-white px-3 py-1.5 rounded-[6px] text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
            >
              <Download size={12} />
              <span>Download File</span>
            </button>
          </div>
        </div>

        {/* File Details Bar */}
        <div className="bg-slate-950/40 px-5 py-2.5 border-b border-slate-800/40 text-[11px] text-slate-400 font-sans">
          <strong>File Description:</strong> {activeFile.description}
        </div>

        {/* Code Content Editor Area */}
        <div className="flex-1 overflow-auto bg-slate-950 p-5 font-mono text-xs text-slate-300 leading-relaxed leading-5">
          <pre className="whitespace-pre select-text">
            <code>
              {activeFile.code}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
