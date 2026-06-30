/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { VIVA_QUESTIONS } from '../data';
import { VivaQuestion } from '../types';
import { 
  Award, MessageSquare, Send, Sparkles, HelpCircle, Eye, EyeOff, 
  BookOpen, ChevronRight, CheckCircle2, User, Loader2 
} from 'lucide-react';

export default function VivaTutor() {
  const [activeQuestion, setActiveQuestion] = useState<VivaQuestion>(VIVA_QUESTIONS[0]);
  const [showClue, setShowClue] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  // Chat interface states
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; content: string }[]>([
    {
      role: 'model',
      content: "Hello Madhu! I am Professor Gemini, your computer science evaluator. Let's practice for your mini-project review. Select one of the key questions on the left, type what you think the answer is, and submit it! I will grade it, explain what parts were correct, and give you supportive tips."
    }
  ]);
  const [freeInput, setFreeInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to chat bottom whenever messages update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSelectQuestion = (q: VivaQuestion) => {
    setActiveQuestion(q);
    setShowClue(false);
    setShowAnswer(false);
    setUserAnswer('');
    
    // Reset conversation context and welcome the student for this specific question
    setMessages([
      {
        role: 'model',
        content: `Excellent selection. Let's test your understanding of ${q.category}: \n\n**"${q.question}"**\n\nTake your time to think, type out your answer below, or ask me for a hint if you are unsure!`
      }
    ]);
  };

  const handleSendResponse = async (e: React.FormEvent, isFreeForm: boolean = false) => {
    e.preventDefault();
    const textToSend = isFreeForm ? freeInput.trim() : userAnswer.trim();
    if (!textToSend) return;

    // Add user message to history
    const userMsg = { role: 'user' as const, content: textToSend };
    setMessages(prev => [...prev, userMsg]);
    
    if (isFreeForm) {
      setFreeInput('');
    } else {
      setUserAnswer('');
    }

    setLoading(true);

    try {
      const payload = {
        history: messages.concat(userMsg).slice(0, -1), // Exclude the current message we just pushed, server handles current separately
        currentMessage: textToSend,
        questionContext: isFreeForm ? null : {
          question: activeQuestion.question,
          idealAnswer: activeQuestion.idealAnswer
        }
      };

      const res = await fetch('/api/viva/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok) {
        setMessages(prev => [...prev, { role: 'model', content: data.reply }]);
      } else {
        setMessages(prev => [...prev, { 
          role: 'model', 
          content: `Evaluation error: ${data.error || 'Server is temporarily busy.'} Please try answering again!` 
        }]);
      }
    } catch (err: any) {
      setMessages(prev => [...prev, { 
        role: 'model', 
        content: "Oops! I had a connection hiccup with my college grading system. Please make sure the backend dev server is fully loaded and retry." 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1 font-sans">
      
      {/* Question Library - Left Section */}
      <div className="lg:col-span-4 bg-white p-5 rounded-lg border border-[#e2e8f0] flex flex-col h-[560px]">
        <h4 className="font-semibold text-slate-800 text-sm flex items-center gap-2 mb-4 shrink-0 uppercase tracking-wider text-[11px]">
          <BookOpen size={15} className="text-[#1e40af]" />
          Viva Voce Question Bank
        </h4>
        
        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {VIVA_QUESTIONS.map((q) => (
            <button
              key={q.id}
              onClick={() => handleSelectQuestion(q)}
              className={`w-full text-left p-3.5 rounded-lg border transition-all cursor-pointer flex items-start gap-2.5 ${
                activeQuestion.id === q.id
                  ? 'bg-blue-50 border-blue-200 shadow-sm'
                  : 'bg-white hover:bg-slate-50 border-[#e2e8f0]'
              }`}
            >
              <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold mt-0.5 uppercase shrink-0 ${
                q.category === 'SQLite' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                q.category === 'Tkinter' ? 'bg-sky-50 text-sky-700 border border-sky-100' :
                q.category === 'Validation' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                'bg-purple-50 text-purple-700 border border-purple-100'
              }`}>
                {q.category}
              </span>
              <div className="flex-1">
                <p className={`text-xs font-semibold leading-relaxed ${
                  activeQuestion.id === q.id ? 'text-blue-950 font-bold' : 'text-slate-700'
                }`}>
                  {q.question}
                </p>
              </div>
              <ChevronRight size={14} className="text-gray-400 shrink-0 mt-0.5" />
            </button>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-[#e2e8f0] bg-slate-50 p-3 rounded-lg text-[11px] text-slate-500 leading-relaxed font-mono">
          <span className="text-[#1e40af] font-bold">🎯 Objective:</span> Practicing these 5 core topics covers 90% of Tkinter/SQLite viva criteria.
        </div>
      </div>

      {/* Interactive Tutor Interface - Right Section */}
      <div className="lg:col-span-8 bg-white p-5 rounded-lg border border-[#e2e8f0] flex flex-col h-[560px]">
        
        {/* Active Question Info Box */}
        <div className="bg-slate-50 border border-[#e2e8f0] rounded-lg p-4 shrink-0 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold text-slate-500 font-mono">QUESTION {activeQuestion.id}:</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-200 font-mono font-semibold text-slate-600">
              {activeQuestion.category} Topic
            </span>
          </div>
          <h3 className="font-semibold text-sm text-slate-800 leading-relaxed">
            {activeQuestion.question}
          </h3>

          <div className="mt-3 flex items-center gap-3 text-xs">
            <button
              onClick={() => setShowClue(!showClue)}
              className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              {showClue ? <EyeOff size={13} /> : <Eye size={13} />}
              <span>{showClue ? 'Hide Clues' : 'Reveal Hints'}</span>
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => setShowAnswer(!showAnswer)}
              className="text-slate-600 hover:text-slate-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              {showAnswer ? <EyeOff size={13} /> : <Eye size={13} />}
              <span>{showAnswer ? 'Hide Perfect Answer' : 'Show Ideal Answer'}</span>
            </button>
          </div>

          {showClue && (
            <div className="mt-2.5 bg-blue-50/50 p-2.5 rounded-lg border border-blue-50 text-[11px] text-blue-900 leading-relaxed font-sans space-y-1">
              <strong>💡 Mentors Clues:</strong>
              <ul className="list-disc pl-4 space-y-0.5">
                {activeQuestion.clues.map((clue, idx) => <li key={idx}>{clue}</li>)}
              </ul>
            </div>
          )}

          {showAnswer && (
            <div className="mt-2.5 bg-emerald-50/60 p-2.5 rounded-lg border border-emerald-100 text-[11px] text-emerald-900 leading-relaxed font-sans">
              <strong>✨ Professor Ideal Response:</strong>
              <p className="mt-1">{activeQuestion.idealAnswer}</p>
            </div>
          )}
        </div>

        {/* AI Conversation Space */}
        <div className="flex-1 overflow-y-auto border border-[#e2e8f0] rounded-lg p-4 space-y-4 mb-4 bg-slate-50/30">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex items-start gap-3 max-w-[85%] ${
                msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              {/* Profile Icon */}
              <div className={`p-2 rounded-lg shrink-0 ${
                msg.role === 'user' ? 'bg-[#1e40af] text-white' : 'bg-slate-200 text-slate-700'
              }`}>
                {msg.role === 'user' ? <User size={14} /> : <Sparkles size={14} className="text-[#1e40af]" />}
              </div>
              
              {/* Message Bubble */}
              <div className={`p-3 rounded-lg text-xs leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-[#1e40af] text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 border border-[#e2e8f0] rounded-tl-none shadow-sm'
              }`}>
                {/* Format paragraphs */}
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-start gap-3 max-w-[85%]">
              <div className="p-2 bg-blue-50 text-[#1e40af] rounded-lg shrink-0 animate-pulse">
                <Loader2 size={14} className="animate-spin" />
              </div>
              <div className="bg-white text-slate-400 border border-[#e2e8f0] p-3 rounded-lg rounded-tl-none text-xs shadow-sm italic flex items-center gap-1">
                <span>Professor is evaluating your response...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* User Action Inputs */}
        <div className="shrink-0 space-y-3">
          {/* Submit active question answer */}
          <form onSubmit={(e) => handleSendResponse(e, false)} className="flex gap-2">
            <input
              type="text"
              placeholder="Type your answer to this question here..."
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={loading}
              className="flex-1 border border-[#cbd5e1] px-4 py-2.5 rounded-lg text-xs bg-white focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
            <button
              type="submit"
              disabled={loading || !userAnswer.trim()}
              className="bg-[#1e40af] hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-[6px] text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 shrink-0 uppercase tracking-wider text-[11px]"
            >
              <Award size={13} /> Submit
            </button>
          </form>

          {/* Ask freeform question */}
          <div className="border-t border-[#e2e8f0] pt-3">
            <form onSubmit={(e) => handleSendResponse(e, true)} className="flex gap-2">
              <input
                type="text"
                placeholder="Or ask the professor anything else (e.g. 'How does commit() work?')..."
                value={freeInput}
                onChange={(e) => setFreeInput(e.target.value)}
                disabled={loading}
                className="flex-1 border border-[#cbd5e1] px-4 py-2.5 rounded-lg text-xs bg-slate-50 focus:bg-white focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100 outline-none transition italic"
              />
              <button
                type="submit"
                disabled={loading || !freeInput.trim()}
                className="bg-slate-800 hover:bg-slate-900 disabled:opacity-50 text-white px-5 py-2.5 rounded-[6px] text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1 shrink-0 uppercase tracking-wider text-[11px]"
              >
                <Send size={12} /> Ask
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
