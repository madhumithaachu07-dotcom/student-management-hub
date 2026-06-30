/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Student } from '../types';
import { Play, Terminal, HelpCircle, Laptop, Minimize2, Square, X, Info, AlertTriangle } from 'lucide-react';

interface TkinterSimulatorProps {
  students: Student[];
  onAddStudent: (student: Student) => { success: boolean; message: string };
  onUpdateStudent: (student: Student) => { success: boolean; message: string };
  onDeleteStudent: (id: string) => { success: boolean; message: string };
}

interface LogEntry {
  time: string;
  type: 'INFO' | 'CALL' | 'SQL' | 'UI' | 'ERROR';
  message: string;
  codeSnippet?: string;
}

export default function TkinterSimulator({
  students,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent
}: TkinterSimulatorProps) {
  // Inputs matching Tkinter Entry boxes
  const [tkId, setTkId] = useState('');
  const [tkName, setTkName] = useState('');
  const [tkAge, setTkAge] = useState('');
  const [tkGender, setTkGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [tkDept, setTkDept] = useState<'BCA' | 'BSc' | 'IT' | 'CSE' | 'ECE' | 'MECH'>('BCA');
  const [tkYear, setTkYear] = useState<'I' | 'II' | 'III' | 'IV'>('III');
  const [tkEmail, setTkEmail] = useState('');
  const [tkPhone, setTkPhone] = useState('');

  // Search entry inside Tkinter simulator
  const [tkSearchBy, setTkSearchBy] = useState<'Name' | 'ID'>('Name');
  const [tkSearchQuery, setTkSearchQuery] = useState('');

  // Local state for table viewing in simulator
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  // Styled MsgBox Popup state
  const [popup, setPopup] = useState<{ type: 'info' | 'error' | 'ask'; title: string; message: string; action?: () => void } | null>(null);

  // Code Debug console logs
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      time: new Date().toLocaleTimeString(),
      type: 'INFO',
      message: 'Tkinter event loop loaded. mainloop() active and listening on port/display standard.',
      codeSnippet: 'root.mainloop()'
    },
    {
      time: new Date().toLocaleTimeString(),
      type: 'INFO',
      message: 'Connected to SQLite local DB: database.db. Tables auto-verified.',
      codeSnippet: 'conn = sqlite3.connect("database.db")'
    }
  ]);

  const addLog = (type: 'INFO' | 'CALL' | 'SQL' | 'UI' | 'ERROR', message: string, codeSnippet?: string) => {
    setLogs(prev => [
      {
        time: new Date().toLocaleTimeString(),
        type,
        message,
        codeSnippet
      },
      ...prev
    ]);
  };

  // Populate Tkinter forms when row is clicked in Tkinter Table
  const handleRowClick = (student: Student) => {
    setTkId(student.id);
    setTkName(student.name);
    setTkAge(student.age.toString());
    setTkGender(student.gender);
    setTkDept(student.department);
    setTkYear(student.year);
    setTkEmail(student.email);
    setTkPhone(student.phone);
    setSelectedStudentId(student.id);

    addLog('UI', `Selected student ID ${student.id} from ttk.Treeview`, 'selected_item = self.student_table.focus()');
  };

  const handleClear = () => {
    setTkId('');
    setTkName('');
    setTkAge('');
    setTkGender('Male');
    setTkDept('BCA');
    setTkYear('I');
    setTkEmail('');
    setTkPhone('');
    setSelectedStudentId(null);
    addLog('UI', 'Cleared form widgets', 'self.clear_form()');
  };

  const validateTkinterFields = () => {
    addLog('CALL', `validation.validate_fields('${tkId}', '${tkName}', '${tkAge}', '${tkEmail}', '${tkPhone}')`, 'is_valid, err_msg = validate_fields(...)');
    
    if (!tkId.trim()) {
      addLog('ERROR', 'Validation failed: Student ID cannot be empty');
      setPopup({ type: 'error', title: 'Validation Error', message: 'Student ID cannot be empty.' });
      return false;
    }
    if (!tkName.trim()) {
      addLog('ERROR', 'Validation failed: Name cannot be empty');
      setPopup({ type: 'error', title: 'Validation Error', message: 'Student Name cannot be empty.' });
      return false;
    }
    if (!tkAge.trim()) {
      addLog('ERROR', 'Validation failed: Age cannot be empty');
      setPopup({ type: 'error', title: 'Validation Error', message: 'Age cannot be empty.' });
      return false;
    }

    const ageNum = parseInt(tkAge);
    if (isNaN(ageNum) || ageNum < 15 || ageNum > 100) {
      addLog('ERROR', 'Validation failed: Age numeric range constraint violated');
      setPopup({ type: 'error', title: 'Validation Error', message: 'Please enter a realistic age (between 15 and 100).' });
      return false;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!tkEmail.trim() || !emailPattern.test(tkEmail)) {
      addLog('ERROR', 'Validation failed: Email pattern regex mismatch');
      setPopup({ type: 'error', title: 'Validation Error', message: 'Please enter a valid email address (e.g., student@gmail.com).' });
      return false;
    }

    if (!tkPhone.trim() || !/^\d{10}$/.test(tkPhone)) {
      addLog('ERROR', 'Validation failed: Phone must be exactly 10 digits');
      setPopup({ type: 'error', title: 'Validation Error', message: 'Phone number must be exactly 10 digits.' });
      return false;
    }

    return true;
  };

  const handleTkAdd = () => {
    if (!validateTkinterFields()) return;

    addLog('CALL', `self.db.add_student('${tkId}', '${tkName}', ${tkAge}, '${tkGender}', '${tkDept}', '${tkYear}', '${tkEmail}', '${tkPhone}')`);
    addLog('SQL', `INSERT INTO students VALUES ('${tkId}', '${tkName}', ${tkAge}, '${tkGender}', '${tkDept}', '${tkYear}', '${tkEmail}', '${tkPhone}', '${new Date().toISOString().split('T')[0]}')`, 'cursor.execute("INSERT INTO students VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", ...)');

    const result = onAddStudent({
      id: tkId.trim(),
      name: tkName.trim(),
      age: parseInt(tkAge),
      gender: tkGender,
      department: tkDept,
      year: tkYear,
      email: tkEmail.trim(),
      phone: tkPhone.trim(),
      registrationDate: new Date().toISOString().split('T')[0]
    });

    if (result.success) {
      addLog('UI', 'messagebox.showinfo("Success", "Student Added Successfully")');
      setPopup({ 
        type: 'info', 
        title: 'Success', 
        message: 'Student Added Successfully!',
        action: () => handleClear()
      });
    } else {
      addLog('ERROR', `Integrity Error: Unique constraint failed for ST_ID ${tkId}`, 'except sqlite3.IntegrityError:');
      setPopup({ type: 'error', title: 'Database Error', message: result.message });
    }
  };

  const handleTkUpdate = () => {
    if (!tkId.trim()) {
      addLog('ERROR', 'No Student ID selected to perform update operation');
      setPopup({ type: 'error', title: 'Error', message: 'Please select a record from the table or provide a Student ID to update.' });
      return;
    }
    if (!validateTkinterFields()) return;

    addLog('CALL', `self.db.update_student('${tkId}', '${tkName}', ${tkAge}, '${tkGender}', '${tkDept}', '${tkYear}', '${tkEmail}', '${tkPhone}')`);
    addLog('SQL', `UPDATE students SET name='${tkName}', age=${tkAge}, gender='${tkGender}', department='${tkDept}', year='${tkYear}', email='${tkEmail}', phone='${tkPhone}' WHERE student_id='${tkId}'`, 'cursor.execute("UPDATE students SET ... WHERE student_id=?", ...)');

    const result = onUpdateStudent({
      id: tkId.trim(),
      name: tkName.trim(),
      age: parseInt(tkAge),
      gender: tkGender,
      department: tkDept,
      year: tkYear,
      email: tkEmail.trim(),
      phone: tkPhone.trim(),
      registrationDate: students.find(s => s.id === tkId.trim())?.registrationDate || new Date().toISOString().split('T')[0]
    });

    if (result.success) {
      addLog('UI', 'messagebox.showinfo("Success", "Student Record Updated Successfully")');
      setPopup({ type: 'info', title: 'Success', message: 'Student Record Updated Successfully!' });
    } else {
      addLog('ERROR', `Database Error on update: ${result.message}`);
      setPopup({ type: 'error', title: 'Database Error', message: result.message });
    }
  };

  const handleTkDelete = () => {
    if (!tkId.trim()) {
      addLog('ERROR', 'No Student ID selected to perform delete operation');
      setPopup({ type: 'error', title: 'Error', message: 'Select a record from the table or provide a Student ID to delete.' });
      return;
    }

    addLog('UI', 'messagebox.askyesno("Confirm Deletion", "Are you sure you want to delete student?")');
    
    setPopup({
      type: 'ask',
      title: 'Confirm Deletion',
      message: `Are you sure you want to delete student: ${tkId}?`,
      action: () => {
        addLog('CALL', `self.db.delete_student('${tkId}')`);
        addLog('SQL', `DELETE FROM students WHERE student_id='${tkId}'`, 'cursor.execute("DELETE FROM students WHERE student_id=?", (student_id,))');
        
        const result = onDeleteStudent(tkId.trim());
        if (result.success) {
          addLog('UI', 'messagebox.showinfo("Deleted", "Student Record Deleted Successfully")');
          setPopup({
            type: 'info',
            title: 'Deleted',
            message: 'Student Record Deleted Successfully!',
            action: () => handleClear()
          });
        } else {
          addLog('ERROR', `Database Error on delete: ${result.message}`);
          setPopup({ type: 'error', title: 'Database Error', message: result.message });
        }
      }
    });
  };

  // Simulated live searches in tkinter table
  const tkFilteredStudents = students.filter(student => {
    const q = tkSearchQuery.toLowerCase().trim();
    if (!q) return true;
    if (tkSearchBy === 'ID') {
      return student.id.toLowerCase().includes(q);
    } else {
      return student.name.toLowerCase().includes(q);
    }
  });

  return (
    <div className="space-y-6">
      {/* Dynamic educational notice */}
      <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-lg text-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex gap-3 items-start">
          <div className="p-2 bg-blue-100 text-[#1e40af] rounded-lg shrink-0 mt-0.5">
            <Laptop size={18} />
          </div>
          <div>
            <h5 className="font-sans font-bold text-slate-800 text-sm">Interactive Tkinter UI Simulator</h5>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl font-sans">
              Evaluate your desktop application layout directly inside the browser! Click buttons, load student rows, and monitor the <strong>Console Debug Logs</strong> to visualize SQLite queries and Python validation code executing behind the scenes.
            </p>
          </div>
        </div>
        <div className="font-mono text-[10px] bg-slate-900 text-slate-300 py-1.5 px-3 rounded-lg flex items-center gap-1">
          <Play size={10} className="text-emerald-400 fill-emerald-400" /> UI_VERSION: Tkinter-8.6
        </div>
      </div>

      {/* Simulator Frame */}
      <div className="bg-slate-300 p-3 rounded-3xl shadow-lg border-4 border-slate-400">
        
        {/* Tkinter Window Titlebar */}
        <div className="bg-slate-800 text-slate-200 px-4 py-2 rounded-t-2xl flex items-center justify-between font-sans text-xs select-none">
          <div className="flex items-center gap-2">
            <Laptop size={14} className="text-sky-400" />
            <span className="font-semibold tracking-wide">Tkinter GUI: Student Management System (Python)</span>
          </div>
          <div className="flex items-center gap-3">
            <Minimize2 size={12} className="hover:text-white cursor-pointer" />
            <Square size={10} className="hover:text-white cursor-pointer" />
            <X size={12} className="hover:text-rose-400 cursor-pointer" />
          </div>
        </div>

        {/* Tkinter Client Workspace Area */}
        <div className="bg-[#ecf0f1] p-4 text-slate-800 min-h-[480px] grid grid-cols-1 md:grid-cols-12 gap-4 relative">
          
          {/* Custom dialog box popups (messagebox.showinfo / showerror) */}
          {popup && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-50 rounded-b-xl backdrop-blur-xs">
              <div className="bg-white rounded-lg shadow-2xl border border-gray-200 w-80 overflow-hidden font-sans">
                <div className="bg-slate-800 text-white px-3 py-1.5 flex items-center gap-2 text-xs font-semibold">
                  {popup.type === 'error' ? <AlertTriangle size={14} className="text-rose-400" /> : <Info size={14} className="text-sky-400" />}
                  <span>{popup.title}</span>
                </div>
                <div className="p-4 text-slate-700 text-xs leading-relaxed">
                  {popup.message}
                </div>
                <div className="bg-slate-50 px-3 py-2 flex justify-end gap-2 border-t border-gray-100">
                  {popup.type === 'ask' ? (
                    <>
                      <button 
                        onClick={() => {
                          if (popup.action) popup.action();
                          setPopup(null);
                        }}
                        className="bg-slate-800 text-white font-semibold text-[11px] px-3 py-1.5 rounded hover:bg-slate-700 cursor-pointer"
                      >
                        Yes
                      </button>
                      <button 
                        onClick={() => setPopup(null)}
                        className="bg-gray-200 text-slate-700 font-semibold text-[11px] px-3 py-1.5 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        No
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => {
                        if (popup.action) popup.action();
                        setPopup(null);
                      }}
                      className="bg-slate-800 text-white font-semibold text-[11px] px-4 py-1.5 rounded hover:bg-slate-700 cursor-pointer"
                    >
                      OK
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Tkinter Banner Title Label */}
          <div className="col-span-12 bg-[#2c3e50] border-4 border-double border-white py-2 text-center text-white select-none">
            <h1 className="text-lg md:text-xl font-bold tracking-wider font-sans">
              STUDENT MANAGEMENT SYSTEM
            </h1>
          </div>

          {/* Tkinter Left Column: Form Details Frame */}
          <div className="col-span-12 md:col-span-5 bg-white border border-[#bdc3c7] p-3 rounded shadow-inner flex flex-col justify-between">
            <div className="text-center border-b border-[#bdc3c7] pb-1.5 mb-3 font-sans font-bold text-xs text-[#2c3e50]">
              --- Student Details Form ---
            </div>

            {/* Inputs grid styled like Tkinter labels and relief-solid text inputs */}
            <div className="space-y-2 text-xs font-sans">
              {[
                { label: 'Student ID :', value: tkId, setter: setTkId, placeholder: 'e.g., ST101' },
                { label: 'Name :', value: tkName, setter: setTkName, placeholder: 'e.g., Madhu' },
                { label: 'Age :', value: tkAge, setter: setTkAge, placeholder: 'e.g., 20' }
              ].map((field, idx) => (
                <div key={idx} className="flex items-center">
                  <span className="w-24 text-slate-700 font-semibold">{field.label}</span>
                  <input 
                    type="text" 
                    placeholder={field.placeholder}
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className="flex-1 border border-slate-400 bg-[#f9f9f9] rounded-sm px-2 py-1 focus:bg-white text-xs text-slate-800"
                  />
                </div>
              ))}

              {[
                { label: 'Gender :', value: tkGender, setter: setTkGender, options: ['Male', 'Female', 'Other'] },
                { label: 'Department :', value: tkDept, setter: setTkDept, options: ['BCA', 'BSc', 'IT', 'CSE', 'ECE', 'MECH'] },
                { label: 'Year :', value: tkYear, setter: setTkYear, options: ['I', 'II', 'III', 'IV'] }
              ].map((field, idx) => (
                <div key={idx} className="flex items-center">
                  <span className="w-24 text-slate-700 font-semibold">{field.label}</span>
                  <select 
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value as any)}
                    className="flex-1 border border-slate-400 bg-[#f1f1f1] rounded-sm px-1.5 py-1 text-xs"
                  >
                    {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              ))}

              {[
                { label: 'Email :', value: tkEmail, setter: setTkEmail, placeholder: 'madhu@gmail.com' },
                { label: 'Phone :', value: tkPhone, setter: setTkPhone, placeholder: '9876543210' }
              ].map((field, idx) => (
                <div key={idx} className="flex items-center">
                  <span className="w-24 text-slate-700 font-semibold">{field.label}</span>
                  <input 
                    type="text" 
                    placeholder={field.placeholder}
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className="flex-1 border border-slate-400 bg-[#f9f9f9] rounded-sm px-2 py-1 focus:bg-white text-xs text-slate-800"
                  />
                </div>
              ))}
            </div>

            {/* Tkinter flat Buttons grid with standard hover focus styles */}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[#bdc3c7] text-xs font-semibold">
              <button 
                onClick={handleTkAdd}
                className="bg-[#1abc9c] hover:bg-[#16a085] text-white py-1.5 rounded-sm shadow-xs border border-teal-600 active:translate-y-[1px] cursor-pointer"
              >
                Add Student
              </button>
              <button 
                onClick={handleTkUpdate}
                className="bg-[#2980b9] hover:bg-[#216f9e] text-white py-1.5 rounded-sm shadow-xs border border-blue-800 active:translate-y-[1px] cursor-pointer"
              >
                Update Record
              </button>
              <button 
                onClick={handleTkDelete}
                className="bg-[#c0392b] hover:bg-[#a62c20] text-white py-1.5 rounded-sm shadow-xs border border-rose-800 active:translate-y-[1px] cursor-pointer"
              >
                Delete Record
              </button>
              <button 
                onClick={handleClear}
                className="bg-[#7f8c8d] hover:bg-[#6c7a7b] text-white py-1.5 rounded-sm shadow-xs border border-gray-600 active:translate-y-[1px] cursor-pointer"
              >
                Clear Form
              </button>
            </div>
            
            <div className="text-[10px] font-mono text-slate-500 mt-2 text-center">
              * Total Tkinter Counts: {students.length}
            </div>
          </div>

          {/* Tkinter Right Column: Explorer / Treeview Table Frame */}
          <div className="col-span-12 md:col-span-7 bg-white border border-[#bdc3c7] p-3 rounded shadow-inner flex flex-col h-[410px]">
            <div className="text-center border-b border-[#bdc3c7] pb-1.5 mb-2 font-sans font-bold text-xs text-[#2c3e50]">
              --- Student Database Explorer (Treeview) ---
            </div>

            {/* Tkinter search components */}
            <div className="flex items-center gap-1.5 text-xs mb-3 font-sans">
              <span className="font-semibold text-slate-700 shrink-0">Search By :</span>
              <select 
                value={tkSearchBy}
                onChange={(e) => setTkSearchBy(e.target.value as any)}
                className="border border-slate-400 bg-slate-50 rounded-sm px-1 py-0.5 text-[11px]"
              >
                <option value="Name">Name</option>
                <option value="ID">ID</option>
              </select>
              <input 
                type="text" 
                placeholder="Type query..."
                value={tkSearchQuery}
                onChange={(e) => {
                  setTkSearchQuery(e.target.value);
                  addLog('UI', `Filtering Treeview by ${tkSearchBy}: "${e.target.value}"`);
                }}
                className="flex-1 border border-slate-400 bg-[#f9f9f9] rounded-sm px-1.5 py-0.5 text-xs focus:bg-white"
              />
              <button 
                onClick={() => addLog('UI', 'Force query refresh executed')}
                className="bg-[#2c3e50] hover:bg-slate-800 text-white font-bold px-2.5 py-1 rounded-sm text-[10px] cursor-pointer"
              >
                Search
              </button>
            </div>

            {/* Simulated Table Grid with scrollbar */}
            <div className="flex-1 border border-[#bdc3c7] overflow-auto rounded-sm text-[11px] font-sans">
              <table className="w-full text-left border-collapse bg-white">
                <thead className="bg-[#bdc3c7] text-[#2c3e50] font-bold sticky top-0 border-b border-slate-400 select-none text-[10px]">
                  <tr>
                    <th className="p-1 px-2 border-r border-[#95a5a6]">ID</th>
                    <th className="p-1 px-2 border-r border-[#95a5a6]">Name</th>
                    <th className="p-1 px-2 border-r border-[#95a5a6] text-center">Age</th>
                    <th className="p-1 px-2 border-r border-[#95a5a6] text-center">Dept</th>
                    <th className="p-1 px-2 text-center">Year</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tkFilteredStudents.map(student => (
                    <tr 
                      key={student.id}
                      onClick={() => handleRowClick(student)}
                      className={`hover:bg-[#d5dbdb]/50 cursor-pointer ${
                        selectedStudentId === student.id ? 'bg-[#d5dbdb] font-semibold text-[#2c3e50]' : ''
                      }`}
                    >
                      <td className="p-1.5 px-2 border-r border-slate-200 font-mono font-bold text-[10px]">{student.id}</td>
                      <td className="p-1.5 px-2 border-r border-slate-200 truncate max-w-[100px]">{student.name}</td>
                      <td className="p-1.5 px-2 border-r border-slate-200 text-center">{student.age}</td>
                      <td className="p-1.5 px-2 border-r border-slate-200 text-center font-mono font-semibold text-[10px]">{student.department}</td>
                      <td className="p-1.5 px-2 text-center font-mono font-semibold text-[10px]">{student.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="text-[9px] font-sans text-slate-500 italic mt-2 text-center bg-slate-100 p-1.5 rounded-xs border border-[#bdc3c7]">
              Double Click simulation: Rows mapped directly with Python event self.student_table.bind(&quot;&lt;ButtonRelease-1&gt;&quot;, self.on_row_select)
            </div>
          </div>
        </div>
      </div>

      {/* Console Debug Log Panel below simulator */}
      <div className="bg-slate-900 rounded-lg p-4 text-slate-200 border border-slate-800 shadow-sm overflow-hidden font-mono text-xs">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-3">
          <div className="flex items-center gap-2 text-slate-300">
            <Terminal size={15} className="text-emerald-400" />
            <span className="font-bold">Console Debug Logs (SQLite3 & Tkinter Activity)</span>
          </div>
          <button 
            onClick={() => setLogs([])}
            className="text-[10px] text-slate-500 hover:text-slate-300 transition-colors font-mono cursor-pointer"
          >
            Clear Terminal
          </button>
        </div>

        {/* Scrollable logs area */}
        <div className="h-44 overflow-y-auto space-y-2.5 pr-1 text-[11px] leading-relaxed select-text">
          {logs.length > 0 ? (
            logs.map((log, index) => (
              <div key={index} className="border-b border-slate-800/40 pb-2">
                <div className="flex items-start gap-2">
                  <span className="text-[10px] text-slate-600 font-semibold">{log.time}</span>
                  <span className={`px-1 rounded-sm text-[9px] font-bold ${
                    log.type === 'INFO' ? 'bg-blue-900/40 text-blue-400 border border-blue-900' :
                    log.type === 'CALL' ? 'bg-amber-900/40 text-amber-400 border border-amber-900' :
                    log.type === 'SQL' ? 'bg-emerald-900/40 text-emerald-400 border border-emerald-900' :
                    log.type === 'UI' ? 'bg-purple-900/40 text-purple-400 border border-purple-900' :
                    'bg-rose-900/40 text-rose-400 border border-rose-900'
                  }`}>
                    {log.type}
                  </span>
                  <span className="text-slate-300 flex-1">{log.message}</span>
                </div>
                {log.codeSnippet && (
                  <div className="mt-1 ml-16 pl-2.5 border-l-2 border-slate-800 text-[10px] text-slate-400 bg-slate-950/40 p-1.5 rounded-md">
                    <span className="text-blue-400">Python: </span>{log.codeSnippet}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center text-slate-600 py-10">
              Terminal is clear. Execute actions in the simulator above to stream debug steps.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
