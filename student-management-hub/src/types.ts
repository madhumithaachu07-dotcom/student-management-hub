/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string; // ST101, etc.
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  department: 'BCA' | 'BSc' | 'IT' | 'CSE' | 'ECE' | 'MECH';
  year: 'I' | 'II' | 'III' | 'IV';
  email: string;
  phone: string;
  registrationDate: string; // e.g., 2026-06-30
}

export interface VivaQuestion {
  id: string;
  category: 'Tkinter' | 'SQLite' | 'Python' | 'Validation' | 'General';
  question: string;
  options?: string[]; // If MCQ
  correctAnswer?: string;
  idealAnswer: string; // Brief perfect answer for oral
  clues: string[];
}

export interface PythonFile {
  name: string;
  description: string;
  code: string;
  language: string;
}

export interface Slide {
  title: string;
  bullets: string[];
  footer?: string;
}
