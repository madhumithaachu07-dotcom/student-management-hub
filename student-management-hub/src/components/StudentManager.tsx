/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Student } from '../types';
import { 
  Plus, Edit2, Trash2, RefreshCw, Search, ShieldAlert, CheckCircle2, 
  Users, Award, Calendar, GraduationCap 
} from 'lucide-react';

interface StudentManagerProps {
  students: Student[];
  onAddStudent: (student: Student) => { success: boolean; message: string };
  onUpdateStudent: (student: Student) => { success: boolean; message: string };
  onDeleteStudent: (id: string) => { success: boolean; message: string };
}

export default function StudentManager({
  students,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent
}: StudentManagerProps) {
  // Form states
  const [studentId, setStudentId] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [department, setDepartment] = useState<'BCA' | 'BSc' | 'IT' | 'CSE' | 'ECE' | 'MECH'>('BCA');
  const [year, setYear] = useState<'I' | 'II' | 'III' | 'IV'>('III');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchBy, setSearchBy] = useState<'ID' | 'Name'>('Name');
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);

  // Form error states
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const showStatus = (type: 'success' | 'error', text: string) => {
    setStatusMsg({ type, text });
    setTimeout(() => {
      setStatusMsg(null);
    }, 4000);
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!studentId.trim()) {
      newErrors.studentId = 'Student ID is required.';
    } else if (!/^[a-zA-Z0-9_-]+$/.test(studentId)) {
      newErrors.studentId = 'Use alphanumeric, hyphen, or underscores only.';
    }

    if (!name.trim()) {
      newErrors.name = 'Name is required.';
    }

    const ageNum = parseInt(age);
    if (!age) {
      newErrors.age = 'Age is required.';
    } else if (isNaN(ageNum) || ageNum < 15 || ageNum > 100) {
      newErrors.age = 'Age must be between 15 and 100.';
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email) {
      newErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(email)) {
      newErrors.email = 'Enter a legitimate email (e.g., mail@gmail.com).';
    }

    if (!phone) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleClear = () => {
    setStudentId('');
    setName('');
    setAge('');
    setGender('Male');
    setDepartment('BCA');
    setYear('III');
    setEmail('');
    setPhone('');
    setSelectedRowId(null);
    setErrors({});
  };

  const handleSelectRow = (student: Student) => {
    setStudentId(student.id);
    setName(student.name);
    setAge(student.age.toString());
    setGender(student.gender);
    setDepartment(student.department);
    setYear(student.year);
    setEmail(student.email);
    setPhone(student.phone);
    setSelectedRowId(student.id);
    setErrors({});
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newStudent: Student = {
      id: studentId.trim(),
      name: name.trim(),
      age: parseInt(age),
      gender,
      department,
      year,
      email: email.trim(),
      phone: phone.trim(),
      registrationDate: new Date().toISOString().split('T')[0]
    };

    const result = onAddStudent(newStudent);
    if (result.success) {
      showStatus('success', result.message);
      handleClear();
    } else {
      showStatus('error', result.message);
      setErrors(prev => ({ ...prev, studentId: result.message }));
    }
  };

  const handleUpdate = () => {
    if (!studentId.trim()) {
      showStatus('error', 'Select a student record or provide a Student ID to update.');
      return;
    }
    if (!validateForm()) return;

    const updatedStudent: Student = {
      id: studentId.trim(),
      name: name.trim(),
      age: parseInt(age),
      gender,
      department,
      year,
      email: email.trim(),
      phone: phone.trim(),
      registrationDate: students.find(s => s.id === studentId.trim())?.registrationDate || new Date().toISOString().split('T')[0]
    };

    const result = onUpdateStudent(updatedStudent);
    if (result.success) {
      showStatus('success', result.message);
    } else {
      showStatus('error', result.message);
    }
  };

  const handleDelete = () => {
    if (!studentId.trim()) {
      showStatus('error', 'Please select a record from the table to delete.');
      return;
    }

    if (confirm(`Are you sure you want to delete student: ${studentId}?`)) {
      const result = onDeleteStudent(studentId.trim());
      if (result.success) {
        showStatus('success', result.message);
        handleClear();
      } else {
        showStatus('error', result.message);
      }
    }
  };

  // Filter students based on search query
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const query = searchQuery.toLowerCase().trim();
      if (!query) return true;
      if (searchBy === 'ID') {
        return student.id.toLowerCase().includes(query);
      } else {
        return student.name.toLowerCase().includes(query);
      }
    });
  }, [students, searchQuery, searchBy]);

  // Compute stats
  const stats = useMemo(() => {
    const total = students.length;
    const depts = students.reduce((acc, curr) => {
      acc[curr.department] = (acc[curr.department] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });
    
    const topDept = Object.entries(depts).sort((a,b) => b[1] - a[1])[0]?.[0] || 'N/A';
    
    const sumAge = students.reduce((sum, curr) => sum + curr.age, 0);
    const avgAge = total > 0 ? (sumAge / total).toFixed(1) : '0';

    return { total, topDept, avgAge };
  }, [students]);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 p-1">
      {/* Dynamic Summary Cards */}
      <div className="xl:col-span-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-[#e2e8f0] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-[#64748b] block uppercase tracking-wider">Total Database Records</span>
            <h4 className="text-2xl font-sans font-bold text-[#1e293b] mt-1">{stats.total} Students</h4>
          </div>
          <div className="bg-blue-50 text-[#1e40af] p-3 rounded-lg">
            <Users size={20} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-[#e2e8f0] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-[#64748b] block uppercase tracking-wider">Top Department</span>
            <h4 className="text-2xl font-sans font-bold text-[#1e293b] mt-1">{stats.topDept}</h4>
          </div>
          <div className="bg-blue-50 text-[#3b82f6] p-3 rounded-lg">
            <GraduationCap size={20} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-[#e2e8f0] flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-[#64748b] block uppercase tracking-wider">Average Roster Age</span>
            <h4 className="text-2xl font-sans font-bold text-[#1e293b] mt-1">{stats.avgAge} Years</h4>
          </div>
          <div className="bg-blue-50 text-[#1e40af] p-3 rounded-lg">
            <Award size={20} />
          </div>
        </div>
      </div>

      {/* LEFT: Student Form */}
      <div className="xl:col-span-5 bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-3 mb-5">
          <h3 className="font-sans font-bold text-sm text-slate-800 uppercase tracking-tight flex items-center gap-2">
            <Calendar size={16} className="text-[#1e40af]" />
            Registration Details
          </h3>
          <button 
            onClick={handleClear}
            className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer transition-colors uppercase tracking-wider"
          >
            <RefreshCw size={11} />
            Clear Form
          </button>
        </div>

        {statusMsg && (
          <div className={`p-3 rounded-md mb-4 flex items-center gap-2 text-xs ${
            statusMsg.type === 'success' 
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' 
              : 'bg-rose-50 text-rose-800 border border-rose-100'
          }`}>
            {statusMsg.type === 'success' ? <CheckCircle2 size={14} /> : <ShieldAlert size={14} />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-semibold text-[#64748b] block mb-1 uppercase tracking-wider">Student ID *</label>
              <input 
                type="text" 
                placeholder="ST101"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                disabled={selectedRowId !== null}
                className={`w-full text-sm border p-2 rounded-[6px] outline-none transition bg-white focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100 ${
                  errors.studentId ? 'border-rose-400 focus:ring-rose-50' : 'border-[#d1d5db]'
                } ${selectedRowId ? 'opacity-60 bg-slate-50 cursor-not-allowed' : ''}`}
              />
              {errors.studentId && <p className="text-[10px] text-rose-500 mt-0.5 font-mono">{errors.studentId}</p>}
            </div>

            <div>
              <label className="text-[11px] font-semibold text-[#64748b] block mb-1 uppercase tracking-wider">Age *</label>
              <input 
                type="number" 
                placeholder="20"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className={`w-full text-sm border p-2 rounded-[6px] outline-none transition bg-white focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100 ${
                  errors.age ? 'border-rose-400' : 'border-[#d1d5db]'
                }`}
              />
              {errors.age && <p className="text-[10px] text-rose-500 mt-0.5 font-mono">{errors.age}</p>}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-[#64748b] block mb-1 uppercase tracking-wider">Full Name *</label>
            <input 
              type="text" 
              placeholder="Madhu"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full text-sm border p-2 rounded-[6px] outline-none transition bg-white focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100 ${
                errors.name ? 'border-rose-400' : 'border-[#d1d5db]'
              }`}
            />
            {errors.name && <p className="text-[10px] text-rose-500 mt-0.5 font-mono">{errors.name}</p>}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-[#64748b] block mb-1 uppercase tracking-wider">Gender *</label>
              <select 
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full text-sm border border-[#d1d5db] p-2 rounded-[6px] outline-none bg-white transition focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-[#64748b] block mb-1 uppercase tracking-wider">Department *</label>
              <select 
                value={department}
                onChange={(e) => setDepartment(e.target.value as any)}
                className="w-full text-sm border border-[#d1d5db] p-2 rounded-[6px] outline-none bg-white transition focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100"
              >
                <option value="BCA">BCA</option>
                <option value="BSc">BSc</option>
                <option value="IT">IT</option>
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
                <option value="MECH">MECH</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-[#64748b] block mb-1 uppercase tracking-wider">Year *</label>
              <select 
                value={year}
                onChange={(e) => setYear(e.target.value as any)}
                className="w-full text-sm border border-[#d1d5db] p-2 rounded-[6px] outline-none bg-white transition focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100"
              >
                <option value="I">I Year</option>
                <option value="II">II Year</option>
                <option value="III">III Year</option>
                <option value="IV">IV Year</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-[#64748b] block mb-1 uppercase tracking-wider">Email Address *</label>
            <input 
              type="text" 
              placeholder="madhu@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full text-sm border p-2 rounded-[6px] outline-none transition bg-white focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100 ${
                errors.email ? 'border-rose-400' : 'border-[#d1d5db]'
              }`}
            />
            {errors.email && <p className="text-[10px] text-rose-500 mt-0.5 font-mono">{errors.email}</p>}
          </div>

          <div>
            <label className="text-[11px] font-semibold text-[#64748b] block mb-1 uppercase tracking-wider">Phone Number *</label>
            <input 
              type="text" 
              placeholder="9876543210"
              value={phone}
              maxLength={10}
              onChange={(e) => setPhone(e.target.value)}
              className={`w-full text-sm border p-2 rounded-[6px] outline-none transition bg-white focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100 ${
                errors.phone ? 'border-rose-400' : 'border-[#d1d5db]'
              }`}
            />
            {errors.phone && <p className="text-[10px] text-rose-500 mt-0.5 font-mono">{errors.phone}</p>}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#e2e8f0]">
            {selectedRowId === null ? (
              <button 
                type="submit" 
                className="col-span-3 bg-[#1e40af] hover:bg-blue-700 text-white font-semibold text-xs py-2.5 rounded-[6px] flex items-center justify-center gap-1.5 cursor-pointer transition-all uppercase tracking-wider"
              >
                <Plus size={14} /> Add Student
              </button>
            ) : (
              <>
                <button 
                  type="button" 
                  onClick={handleUpdate}
                  className="bg-[#1e40af] hover:bg-blue-700 text-white font-semibold text-xs py-2.5 rounded-[6px] flex items-center justify-center gap-1 cursor-pointer transition-all uppercase tracking-wider"
                >
                  <Edit2 size={13} /> Update
                </button>
                <button 
                  type="button" 
                  onClick={handleDelete}
                  className="bg-[#ef4444] hover:bg-red-600 text-white font-semibold text-xs py-2.5 rounded-[6px] flex items-center justify-center gap-1 cursor-pointer transition-all uppercase tracking-wider"
                >
                  <Trash2 size={13} /> Delete
                </button>
                <button 
                  type="button" 
                  onClick={handleClear}
                  className="bg-[#f1f5f9] hover:bg-slate-200 border border-[#cbd5e1] text-[#334155] font-semibold text-xs py-2.5 rounded-[6px] flex items-center justify-center cursor-pointer transition-all uppercase tracking-wider"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </form>
      </div>

      {/* RIGHT: SQLite Database Explorer Table */}
      <div className="xl:col-span-7 bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0] flex flex-col h-[582px]">
        <div className="border-b border-[#e2e8f0] pb-3 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <h3 className="font-sans font-bold text-sm text-slate-800 uppercase tracking-tight">
            Records Registry
          </h3>
          <div className="flex items-center gap-2">
            <select 
              value={searchBy}
              onChange={(e) => setSearchBy(e.target.value as any)}
              className="text-xs border border-[#cbd5e1] p-1.5 rounded-lg bg-slate-50 outline-none text-[#475569] font-medium"
            >
              <option value="Name">Search: Name</option>
              <option value="ID">Search: ID</option>
            </select>
            <div className="relative">
              <Search size={12} className="absolute left-3 top-2.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search records..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs border border-[#cbd5e1] pl-8 pr-2.5 py-1.5 rounded-full bg-white outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-100 w-44 md:w-56"
              />
            </div>
          </div>
        </div>

        {/* Database Table */}
        <div className="overflow-auto flex-1 border border-[#e2e8f0] rounded-lg relative">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-[#f8fafc] text-[#475569] text-[11px] font-semibold uppercase sticky top-0 border-b border-[#e2e8f0] z-10">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3 text-center">Age</th>
                <th className="p-3 text-center">Gender</th>
                <th className="p-3 text-center">Dept</th>
                <th className="p-3 text-center">Year</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr 
                    key={student.id} 
                    onClick={() => handleSelectRow(student)}
                    className={`cursor-pointer transition-colors border-b border-[#f1f5f9] text-[13px] text-[#1e293b] ${
                      selectedRowId === student.id 
                        ? 'bg-blue-50 hover:bg-blue-100/80 text-blue-900 font-medium' 
                        : 'hover:bg-[#f1f7ff]'
                    }`}
                  >
                    <td className="p-3 font-mono text-xs font-semibold">{student.id}</td>
                    <td className="p-3 font-sans truncate max-w-[120px] font-medium">{student.name}</td>
                    <td className="p-3 text-center">{student.age}</td>
                    <td className="p-3 text-center text-xs">{student.gender}</td>
                    <td className="p-3 text-center font-mono text-xs">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        student.department === 'BCA' ? 'bg-blue-100 text-blue-700' :
                        student.department === 'CSE' ? 'bg-purple-100 text-purple-700' :
                        student.department === 'IT' ? 'bg-green-100 text-green-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {student.department}
                      </span>
                    </td>
                    <td className="p-3 text-center font-mono text-xs font-semibold">{student.year}</td>
                    <td className="p-3 text-xs truncate max-w-[130px]">{student.email}</td>
                    <td className="p-3 font-mono text-xs text-center">{student.phone}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="p-12 text-center text-slate-400 font-sans">
                    No matching student records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Table helper notes */}
        <div className="bg-[#f8fafc] border border-[#e2e8f0] p-2.5 rounded-lg text-xs text-[#475569] mt-3 font-mono flex items-center gap-1.5">
          <span className="text-[#1e40af] font-bold">💡 Tip:</span>
          <span>Click on any student row above to load details into the Form, edit values, or hit Delete.</span>
        </div>
      </div>
    </div>
  );
}
