/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Student } from './types';
import { INITIAL_STUDENTS } from './data';
import StudentManager from './components/StudentManager';
import TkinterSimulator from './components/TkinterSimulator';
import SourceCodeViewer from './components/SourceCodeViewer';
import VivaTutor from './components/VivaTutor';
import ReportBuilder from './components/ReportBuilder';
import { 
  Users, Laptop, FileCode, Award, BookOpen, GraduationCap, Github 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'explorer' | 'tkinter' | 'code' | 'viva' | 'deliverables'>('explorer');

  // Load students from localStorage or fallback to initial records
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('sms_students');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse students from localStorage, fallback to initial data.');
      }
    }
    return INITIAL_STUDENTS;
  });

  // Save to localStorage whenever students array updates
  useEffect(() => {
    localStorage.setItem('sms_students', JSON.stringify(students));
  }, [students]);

  // Global CRUD action helpers to sync state across Explorer & Tkinter tabs
  const handleAddStudent = (student: Student): { success: boolean; message: string } => {
    const exists = students.some(s => s.id.toLowerCase() === student.id.toLowerCase());
    if (exists) {
      return { success: false, message: `Integrity Error: Student ID ${student.id} already exists!` };
    }
    setStudents(prev => [...prev, student]);
    return { success: true, message: 'Student Added Successfully' };
  };

  const handleUpdateStudent = (student: Student): { success: boolean; message: string } => {
    const exists = students.some(s => s.id.toLowerCase() === student.id.toLowerCase());
    if (!exists) {
      return { success: false, message: `Error: Student ID ${student.id} not found.` };
    }
    setStudents(prev => prev.map(s => s.id.toLowerCase() === student.id.toLowerCase() ? student : s));
    return { success: true, message: 'Student Record Updated Successfully' };
  };

  const handleDeleteStudent = (id: string): { success: boolean; message: string } => {
    const exists = students.some(s => s.id.toLowerCase() === id.toLowerCase());
    if (!exists) {
      return { success: false, message: `Error: Student ID ${id} not found.` };
    }
    setStudents(prev => prev.filter(s => s.id.toLowerCase() !== id.toLowerCase()));
    return { success: true, message: 'Student Record Deleted Successfully' };
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col justify-between selection:bg-blue-100 selection:text-[#1e40af]">
      
      {/* Primary Top Header Banner */}
      <header className="bg-[#1e40af] text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600/30 text-white p-2.5 rounded-xl border border-white/10 shadow-inner">
              <GraduationCap size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight leading-none uppercase">
                Student Management System
              </h1>
              <p className="text-xs text-blue-100 mt-1 font-sans">
                College Mini-Project companion suite for Python, Tkinter, and SQLite3.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] text-blue-100 bg-blue-900/40 p-2 rounded-xl border border-white/10 leading-none">
            <span>STUDENT ID: MADHU</span>
            <span className="text-blue-300">|</span>
            <span>SYSTEM: ONLINE</span>
          </div>
        </div>
      </header>

      {/* Main Body Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        
        {/* Dynamic Navigation Rails */}
        <div className="flex flex-wrap gap-2 border-b border-[#e2e8f0] pb-2 overflow-x-auto">
          {[
            { id: 'explorer', label: '🗄️ Student Explorer', desc: 'React SQLite View' },
            { id: 'tkinter', label: '🖥️ Tkinter Simulator', desc: 'Mock Python GUI' },
            { id: 'code', label: '💾 Python Source Files', desc: 'Complete Codebase' },
            { id: 'viva', label: '🎓 AI Viva Prep Board', desc: 'Practice Examiner' },
            { id: 'deliverables', label: '📄 Synopses & Slides', desc: 'Academic PPT Suite' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl border text-left transition-all duration-200 shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white border-blue-300 text-[#1e40af] shadow-xs ring-1 ring-blue-50/50'
                  : 'bg-transparent border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <div className="text-xs font-bold leading-none">{tab.label}</div>
              <div className="text-[10px] text-slate-400 font-medium mt-1 select-none">{tab.desc}</div>
            </button>
          ))}
        </div>

        {/* Tab Panel Loader */}
        <div className="flex-1">
          {activeTab === 'explorer' && (
            <StudentManager 
              students={students} 
              onAddStudent={handleAddStudent}
              onUpdateStudent={handleUpdateStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          )}

          {activeTab === 'tkinter' && (
            <TkinterSimulator 
              students={students} 
              onAddStudent={handleAddStudent}
              onUpdateStudent={handleUpdateStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          )}

          {activeTab === 'code' && (
            <SourceCodeViewer />
          )}

          {activeTab === 'viva' && (
            <VivaTutor />
          )}

          {activeTab === 'deliverables' && (
            <ReportBuilder />
          )}
        </div>
      </main>

      {/* Flat Academic Footer */}
      <footer className="bg-slate-100 border-t border-[#cbd5e1] py-3 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600 font-mono">
          <div className="flex items-center gap-2">
            <span>Status:</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              System Ready
            </span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-4">
            <span>Active Database: <b>student_db.sqlite</b></span>
            <span className="text-slate-400">|</span>
            <span>Total Records: <b>{students.length}</b></span>
            <span className="text-slate-400">|</span>
            <span>Version 1.2.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
