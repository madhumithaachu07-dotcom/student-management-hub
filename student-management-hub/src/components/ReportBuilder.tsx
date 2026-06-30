/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PRESENTATION_SLIDES } from '../data';
import { Slide } from '../types';
import { 
  FileText, Presentation, Printer, ChevronLeft, ChevronRight, 
  BookOpen, ClipboardCopy, Check, CheckSquare, Award
} from 'lucide-react';

export default function ReportBuilder() {
  const [activeMode, setActiveMode] = useState<'report' | 'ppt'>('report');
  const [slideIndex, setSlideIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeSlide: Slide = PRESENTATION_SLIDES[slideIndex];

  const handleCopyReport = () => {
    const text = document.getElementById('report-content')?.innerText || '';
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Top Selector Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-[#e2e8f0] pb-4">
        <div>
          <h3 className="font-semibold text-slate-800 text-base">
            🎓 College Deliverables Suite
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Access pre-formatted academic materials to excel in your project reviews.
          </p>
        </div>

        <div className="flex gap-2 bg-slate-100 p-1 rounded-lg shrink-0">
          <button
            onClick={() => setActiveMode('report')}
            className={`px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeMode === 'report'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText size={14} /> Project Synopsis
          </button>
          <button
            onClick={() => setActiveMode('ppt')}
            className={`px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeMode === 'ppt'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Presentation size={14} /> PPT Slides Deck
          </button>
        </div>
      </div>

      {activeMode === 'report' ? (
        // Mode 1: Academic Report
        <div className="space-y-4">
          
          {/* Action Header */}
          <div className="flex justify-between items-center bg-blue-50/50 p-4 border border-blue-50 rounded-lg">
            <div className="text-xs text-blue-950">
              💡 <strong>Evaluation Tip:</strong> Press <strong>Ctrl+P</strong> (or click Print) to print the report directly or save it as a PDF! It uses print-safe layouts.
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleCopyReport}
                className="bg-white hover:bg-slate-50 border border-[#cbd5e1] text-slate-700 px-3.5 py-1.5 rounded-[6px] text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
              >
                {copied ? <Check size={13} className="text-emerald-500" /> : <ClipboardCopy size={13} />}
                <span>{copied ? 'Copied!' : 'Copy Text'}</span>
              </button>
              <button
                onClick={handlePrint}
                className="bg-[#1e40af] hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-[6px] text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all shadow-xs uppercase tracking-wider text-[11px]"
              >
                <Printer size={13} /> Print Report
              </button>
            </div>
          </div>

          {/* Document Content */}
          <div 
            id="report-content" 
            className="bg-white p-8 md:p-12 border border-[#e2e8f0] rounded-lg shadow-sm text-slate-800 leading-relaxed max-w-4xl mx-auto space-y-8 select-text print:p-0 print:shadow-none print:border-none"
          >
            {/* Cover Section */}
            <div className="text-center space-y-4 border-b border-gray-100 pb-8">
              <h1 className="text-2xl md:text-3xl font-sans font-bold text-slate-900 tracking-tight uppercase">
                Project Synopsis
              </h1>
              <h2 className="text-lg font-sans font-semibold text-indigo-600 uppercase">
                Student Management System
              </h2>
              <p className="text-xs font-mono text-slate-500">
                A MINI PROJECT SUBMITTED IN PARTIAL FULFILLMENT OF REVIEWS
              </p>
              
              <div className="py-6 border-y border-dashed border-gray-100 flex justify-between text-xs font-mono text-slate-600 max-w-md mx-auto">
                <div className="text-left">
                  <span className="block font-bold">SUBMITTED BY:</span>
                  <span>MADHU</span>
                </div>
                <div className="text-right">
                  <span className="block font-bold">TECHNOLOGY:</span>
                  <span>PYTHON, TKINTER, SQLITE3</span>
                </div>
              </div>
            </div>

            {/* Sections */}
            <div className="space-y-6">
              
              {/* Abstract */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 uppercase font-mono tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-3 bg-indigo-600 rounded-xs" />
                  1. Abstract & Scope
                </h3>
                <p className="text-xs text-slate-600 text-justify leading-relaxed">
                  The Student Management System is an offline-first desktop solution engineered using Python 3, Tkinter GUI modules, and SQLite embedded databases. Conventional methods of registering students, maintaining records, and indexing directories using paper ledgers or excel blocks are notoriously prone to identity duplication, format inconsistencies, and slow queries. This project introduces a robust, modular Object-Oriented application designed to let administrators register new students, look up profiles instantly via dynamic LIKE-expression searches, update records upon progression, and execute secure relational deletions with zero administrative friction.
                </p>
              </section>

              {/* Specifications */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 uppercase font-mono tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-3 bg-indigo-600 rounded-xs" />
                  2. System Specifications
                </h3>
                <div className="grid grid-cols-2 gap-4 text-xs font-sans text-slate-600">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <strong className="block text-slate-800 font-semibold mb-1">Software Specifications</strong>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Development Language: Python 3.10+</li>
                      <li>Graphic Framework: Tkinter Desktop Core</li>
                      <li>Database Manager: SQLite (Serverless)</li>
                      <li>IDE: VS Code (with Python Engine)</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <strong className="block text-slate-800 font-semibold mb-1">Functional Features</strong>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Complete CRUD Database Transactions</li>
                      <li>Regex-driven Form Validation Filters</li>
                      <li>Dynamic instant record matching</li>
                      <li>Scrollable Treeview Grid display panels</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Schema Design */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 uppercase font-mono tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-3 bg-indigo-600 rounded-xs" />
                  3. Relational Table Schema & Attributes
                </h3>
                <p className="text-xs text-slate-600">
                  Data elements are stored in the local file <code>database.db</code> under the <code>students</code> relational table. Constraints are validated at database insertion levels.
                </p>
                <div className="overflow-x-auto border border-gray-100 rounded-xl text-xs font-sans">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-800 font-semibold">
                      <tr>
                        <th className="p-2 border-b">Field Name</th>
                        <th className="p-2 border-b">SQL DataType</th>
                        <th className="p-2 border-b">Constraints</th>
                        <th className="p-2 border-b">Example Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 text-slate-600">
                      <tr>
                        <td className="p-2 font-mono text-[11px]">student_id</td>
                        <td className="p-2 font-mono text-[11px]">TEXT</td>
                        <td className="p-2 text-indigo-700 font-semibold">PRIMARY KEY, UNIQUE</td>
                        <td className="p-2">ST101</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-mono text-[11px]">name</td>
                        <td className="p-2 font-mono text-[11px]">TEXT</td>
                        <td className="p-2">NOT NULL</td>
                        <td className="p-2">Madhu</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-mono text-[11px]">age</td>
                        <td className="p-2 font-mono text-[11px]">INTEGER</td>
                        <td className="p-2">NOT NULL, range 15-100</td>
                        <td className="p-2">20</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-mono text-[11px]">department</td>
                        <td className="p-2 font-mono text-[11px]">TEXT</td>
                        <td className="p-2">Dropdown Enum</td>
                        <td className="p-2">BCA</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-mono text-[11px]">email</td>
                        <td className="p-2 font-mono text-[11px]">TEXT</td>
                        <td className="p-2">Pattern regex checked</td>
                        <td className="p-2">madhu@gmail.com</td>
                      </tr>
                      <tr>
                        <td className="p-2 font-mono text-[11px]">phone</td>
                        <td className="p-2 font-mono text-[11px]">TEXT</td>
                        <td className="p-2">Exactly 10 digits</td>
                        <td className="p-2">9876543210</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* System Testing Matrix */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 uppercase font-mono tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-3 bg-indigo-600 rounded-xs" />
                  4. Testing Matrix
                </h3>
                <div className="space-y-2 text-xs text-slate-600 font-sans">
                  <div className="flex gap-2 items-start bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <CheckSquare size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>TC_001 (Empty Entry Block)</strong>: Attempts to register without supplying fields. Expected result: Form prompts <code>"Student ID cannot be empty"</code> popup trigger. Status: <strong>PASS</strong>.
                    </div>
                  </div>
                  <div className="flex gap-2 items-start bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <CheckSquare size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>TC_002 (Identity Duplication Check)</strong>: Attempts to register student ST101 twice. Expected result: SQLite integrity index rejects transaction and returns exception to GUI. Status: <strong>PASS</strong>.
                    </div>
                  </div>
                  <div className="flex gap-2 items-start bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <CheckSquare size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>TC_003 (Regular Expression email validator)</strong>: Registers student with email <code>"madhu#gmail"</code>. Expected result: Regex pattern returns invalid prompt. Status: <strong>PASS</strong>.
                    </div>
                  </div>
                </div>
              </section>
            </div>
            
            <div className="text-center pt-8 border-t border-gray-100 font-mono text-[10px] text-slate-400">
              End of Project Synopsis Document
            </div>
          </div>
        </div>
      ) : (
        // Mode 2: Presentation Deck
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-50 text-xs text-blue-900 font-sans text-center">
            📺 Use this slide deck layout to rehearse your actual college project presentation.
          </div>

          {/* Slide Box */}
          <div className="bg-slate-900 rounded-lg aspect-[16/10] border border-slate-800 p-8 flex flex-col justify-between text-white relative shadow-md transition-all">
            
            {/* Top Bar Decoration */}
            <div className="flex items-center justify-between text-[11px] font-mono text-[#3b82f6] tracking-wider font-semibold border-b border-slate-800 pb-4">
              <span>PROJECT EVALUATION PRESENTER</span>
              <span>SLIDE {slideIndex + 1} OF {PRESENTATION_SLIDES.length}</span>
            </div>

            {/* Slide Body */}
            <div className="flex-1 flex flex-col justify-center py-6 space-y-5">
              <h2 className="text-xl md:text-2xl font-bold font-sans text-slate-100 tracking-tight flex items-center gap-2">
                <span className="w-2.5 h-5 bg-[#3b82f6] rounded-sm" />
                {activeSlide.title}
              </h2>
              
              <ul className="space-y-3 pl-4">
                {activeSlide.bullets.map((b, idx) => (
                  <li key={idx} className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans flex items-start gap-2">
                    <span className="text-[#3b82f6] mt-1">▪</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Slide Footer */}
            <div className="border-t border-slate-800 pt-4 flex justify-between items-center text-[10px] text-slate-500 font-mono">
              <span>{activeSlide.footer || 'Student Management System'}</span>
              <span className="text-blue-500 font-bold">Madhu • BCA III</span>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-[#e2e8f0] max-w-sm mx-auto shadow-xs">
            <button
              onClick={() => setSlideIndex(prev => Math.max(0, prev - 1))}
              disabled={slideIndex === 0}
              className="bg-white border border-[#cbd5e1] hover:bg-slate-100 text-slate-700 disabled:opacity-45 p-2 rounded-[6px] text-xs cursor-pointer transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-xs font-mono font-bold text-slate-600">
              Slide {slideIndex + 1} of {PRESENTATION_SLIDES.length}
            </span>
            <button
              onClick={() => setSlideIndex(prev => Math.min(PRESENTATION_SLIDES.length - 1, prev + 1))}
              disabled={slideIndex === PRESENTATION_SLIDES.length - 1}
              className="bg-white border border-[#cbd5e1] hover:bg-slate-100 text-slate-700 disabled:opacity-45 p-2 rounded-[6px] text-xs cursor-pointer transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
