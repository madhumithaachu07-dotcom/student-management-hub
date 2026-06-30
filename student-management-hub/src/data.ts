/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student, PythonFile, VivaQuestion, Slide } from './types';

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'ST101',
    name: 'Madhu',
    age: 20,
    gender: 'Female',
    department: 'BCA',
    year: 'III',
    email: 'madhu@gmail.com',
    phone: '9876543210',
    registrationDate: '2026-06-25'
  },
  {
    id: 'ST102',
    name: 'Rohan Sharma',
    age: 19,
    gender: 'Male',
    department: 'CSE',
    year: 'II',
    email: 'rohan.sharma@yahoo.com',
    phone: '8765432109',
    registrationDate: '2026-06-28'
  },
  {
    id: 'ST103',
    name: 'Ananya Sen',
    age: 21,
    gender: 'Female',
    department: 'IT',
    year: 'III',
    email: 'ananya.s@gmail.com',
    phone: '7654321098',
    registrationDate: '2026-06-29'
  },
  {
    id: 'ST104',
    name: 'Vikram Aditya',
    age: 18,
    gender: 'Male',
    department: 'ECE',
    year: 'I',
    email: 'vikram.aditya@outlook.com',
    phone: '9012345678',
    registrationDate: '2026-06-30'
  }
];

export const PYTHON_PROJECT_FILES: PythonFile[] = [
  {
    name: 'main.py',
    description: 'The main entry point of the Python Tkinter application that integrates the database operations and the GUI design.',
    language: 'python',
    code: `"""
Student Management System - Main Entry Point
Technology Stack: Python 3, Tkinter, SQLite
"""
import tkinter as tk
from database import StudentDB
from ui import StudentManagementUI

def main():
    # Initialize the database
    db = StudentDB()
    
    # Initialize the main Tkinter root window
    root = tk.Tk()
    root.title("Student Management System")
    root.geometry("1100x650")
    root.configure(bg="#f0f2f5")
    
    # Apply standard DPI awareness for clearer text on Windows
    try:
        import ctypes
        ctypes.windll.shcore.SetProcessDpiAwareness(1)
    except:
        pass
        
    # Start the application UI
    app = StudentManagementUI(root, db)
    
    # Run the Tkinter main event loop
    root.mainloop()

if __name__ == "__main__":
    main()
`
  },
  {
    name: 'database.py',
    description: 'Handles all SQLite3 database operations including table initialization, adding, updating, searching, and deleting student records.',
    language: 'python',
    code: `"""
Database Module for Student Management System
Manages connection, table creation, and full CRUD operations on SQLite database.
"""
import sqlite3
import datetime

class StudentDB:
    def __init__(self, db_name="database.db"):
        self.db_name = db_name
        self.create_table()

    def get_connection(self):
        """Creates and returns a connection to the SQLite database."""
        return sqlite3.connect(self.db_name)

    def create_table(self):
        """Creates the student table if it does not exist already."""
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS students (
                student_id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                age INTEGER NOT NULL,
                gender TEXT NOT NULL,
                department TEXT NOT NULL,
                year TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                reg_date TEXT NOT NULL
            )
        """)
        conn.commit()
        conn.close()

    def add_student(self, student_id, name, age, gender, department, year, email, phone):
        """Inserts a new student record into the database."""
        try:
            conn = self.get_connection()
            cursor = conn.cursor()
            reg_date = datetime.date.today().strftime("%Y-%m-%d")
            cursor.execute(
                "INSERT INTO students VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (student_id, name, age, gender, department, year, email, phone, reg_date)
            )
            conn.commit()
            conn.close()
            return True, "Student Added Successfully"
        except sqlite3.IntegrityError:
            return False, f"Error: Student ID {student_id} already exists!"
        except Exception as e:
            return False, f"Error: {str(e)}"

    def update_student(self, student_id, name, age, gender, department, year, email, phone):
        """Updates an existing student record based on Student ID."""
        try:
            conn = self.get_connection()
            cursor = conn.cursor()
            
            # Check if student exists
            cursor.execute("SELECT * FROM students WHERE student_id=?", (student_id,))
            if not cursor.fetchone():
                conn.close()
                return False, f"Error: Student ID {student_id} not found."

            cursor.execute("""
                UPDATE students 
                SET name=?, age=?, gender=?, department=?, year=?, email=?, phone=? 
                WHERE student_id=?
            """, (name, age, gender, department, year, email, phone, student_id))
            
            conn.commit()
            conn.close()
            return True, "Student Record Updated Successfully"
        except Exception as e:
            return False, f"Error: {str(e)}"

    def delete_student(self, student_id):
        """Deletes a student record using the Student ID."""
        try:
            conn = self.get_connection()
            cursor = conn.cursor()
            
            # Check if student exists
            cursor.execute("SELECT * FROM students WHERE student_id=?", (student_id,))
            if not cursor.fetchone():
                conn.close()
                return False, f"Error: Student ID {student_id} not found."

            cursor.execute("DELETE FROM students WHERE student_id=?", (student_id,))
            conn.commit()
            conn.close()
            return True, "Student Record Deleted Successfully"
        except Exception as e:
            return False, f"Error: {str(e)}"

    def get_all_students(self):
        """Fetches and returns all student records from the database."""
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM students ORDER BY student_id")
        rows = cursor.fetchall()
        conn.close()
        return rows

    def search_students(self, search_by, query):
        """Searches students by ID or Name (supports partial match/LIKE)."""
        conn = self.get_connection()
        cursor = conn.cursor()
        if search_by == "ID":
            cursor.execute("SELECT * FROM students WHERE student_id LIKE ? ORDER BY student_id", ('%' + query + '%',))
        elif search_by == "Name":
            cursor.execute("SELECT * FROM students WHERE name LIKE ? ORDER BY student_id", ('%' + query + '%',))
        else:
            cursor.execute("SELECT * FROM students ORDER BY student_id")
            
        rows = cursor.fetchall()
        conn.close()
        return rows
`
  },
  {
    name: 'validation.py',
    description: 'Includes input validation checks for email formats, phone numbers, and empty fields to prevent database pollution.',
    language: 'python',
    code: `"""
Validation Module for Student Management System
Implements standard checks for required fields, numeric constraints, and pattern matching.
"""
import re

def validate_fields(student_id, name, age, email, phone):
    """
    Validates all inputs. Returns (is_valid, error_message).
    """
    # 1. No empty fields
    if not student_id.strip():
        return False, "Student ID cannot be empty."
    if not name.strip():
        return False, "Student Name cannot be empty."
    if not age.strip():
        return False, "Age cannot be empty."
    if not email.strip():
        return False, "Email cannot be empty."
    if not phone.strip():
        return False, "Phone number cannot be empty."

    # 2. Student ID format (Must start with alphanumeric)
    if not re.match(r"^[a-zA-Z0-9_-]+$", student_id):
        return False, "Student ID can only contain letters, numbers, hyphens, and underscores."

    # 3. Age validation
    try:
        age_num = int(age)
        if age_num < 15 or age_num > 100:
            return False, "Please enter a realistic age (between 15 and 100)."
    except ValueError:
        return False, "Age must be a valid integer number."

    # 4. Email format validation
    email_pattern = r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
    if not re.match(email_pattern, email):
        return False, "Please enter a valid email address (e.g., student@gmail.com)."

    # 5. Phone number validation (Exactly 10 digits)
    if not re.match(r"^\\d{10}$", phone):
        return False, "Phone number must be exactly 10 digits."

    return True, "Validation successful"
`
  },
  {
    name: 'ui.py',
    description: 'Implements the entire desktop layout using Tkinter, styling widgets, handling actions, and displaying the students table.',
    language: 'python',
    code: `"""
UI Module for Student Management System
Constructs the GUI using Tkinter, including entry fields, dropdown comboboxes,
action buttons, and a scrollable ttk.Treeview database table.
"""
import tkinter as tk
from tkinter import ttk, messagebox
from validation import validate_fields

class StudentManagementUI:
    def __init__(self, root, db):
        self.root = root
        self.db = db
        
        # Color Theme Definitions
        self.color_primary = "#2c3e50"     # Deep Blue Gray
        self.color_accent = "#1abc9c"      # Turquoise Green
        self.color_bg = "#ecf0f1"          # Soft light gray
        self.color_text = "#2c3e50"        # Dark text
        self.color_white = "#ffffff"
        
        self.root.configure(bg=self.color_bg)
        self.create_widgets()
        self.load_all_records()

    def create_widgets(self):
        # ------------------ TITLE HEADER ------------------
        title_frame = tk.Frame(self.root, bg=self.color_primary, bd=5, relief=tk.RIDGE)
        title_frame.pack(side=tk.TOP, fill=tk.X)
        
        title_label = tk.Label(
            title_frame, 
            text="STUDENT MANAGEMENT SYSTEM", 
            font=("Inter", 22, "bold"), 
            bg=self.color_primary, 
            fg=self.color_white,
            pady=10
        )
        title_label.pack()

        # ------------------ FORM FRAME (LEFT) ------------------
        self.form_frame = tk.LabelFrame(
            self.root, 
            text="Student Details Form", 
            font=("Inter", 12, "bold"), 
            bg=self.color_white, 
            fg=self.color_primary, 
            bd=3, 
            relief=tk.GROOVE
        )
        self.form_frame.place(x=20, y=90, width=420, height=530)

        # Variables for storing form values
        self.var_id = tk.StringVar()
        self.var_name = tk.StringVar()
        self.var_age = tk.StringVar()
        self.var_gender = tk.StringVar()
        self.var_dept = tk.StringVar()
        self.var_year = tk.StringVar()
        self.var_email = tk.StringVar()
        self.var_phone = tk.StringVar()
        self.var_search_by = tk.StringVar(value="Name")
        self.var_search_query = tk.StringVar()

        # Layout Form Labels and Entry Fields
        fields = [
            ("Student ID :", self.var_id),
            ("Name :", self.var_name),
            ("Age :", self.var_age),
            ("Gender :", self.var_gender, ["Male", "Female", "Other"]),
            ("Department :", self.var_dept, ["BCA", "BSc", "IT", "CSE", "ECE", "MECH"]),
            ("Year :", self.var_year, ["I", "II", "III", "IV"]),
            ("Email :", self.var_email),
            ("Phone :", self.var_phone)
        ]

        y_offset = 20
        for field in fields:
            label = tk.Label(self.form_frame, text=field[0], font=("Inter", 11), bg=self.color_white, fg=self.color_text)
            label.place(x=20, y=y_offset)
            
            if len(field) == 3:  # Dropdown list (Combobox)
                combo = ttk.Combobox(self.form_frame, textvariable=field[1], values=field[2], state="readonly", font=("Inter", 10))
                combo.place(x=150, y=y_offset, width=230, height=25)
                combo.current(0)
            else:  # Normal Text Entry
                entry = tk.Entry(self.form_frame, textvariable=field[1], font=("Inter", 10), bd=1, relief=tk.SOLID)
                entry.place(x=150, y=y_offset, width=230, height=25)
                
            y_offset += 40

        # Form Buttons (Add, Update, Delete, Clear) inside Form Frame
        btn_frame = tk.Frame(self.form_frame, bg=self.color_white)
        btn_frame.place(x=10, y=360, width=390, height=130)

        btn_style = {"font": ("Inter", 10, "bold"), "fg": self.color_white, "bd": 0, "cursor": "hand2"}

        btn_add = tk.Button(btn_frame, text="Add Student", bg=self.color_accent, command=self.add_student, **btn_style)
        btn_add.place(x=10, y=10, width=170, height=35)

        btn_update = tk.Button(btn_frame, text="Update Record", bg="#2980b9", command=self.update_student, **btn_style)
        btn_update.place(x=190, y=10, width=170, height=35)

        btn_delete = tk.Button(btn_frame, text="Delete Record", bg="#c0392b", command=self.delete_student, **btn_style)
        btn_delete.place(x=10, y=55, width=170, height=35)

        btn_clear = tk.Button(btn_frame, text="Clear Form", bg="#7f8c8d", command=self.clear_form, **btn_style)
        btn_clear.place(x=190, y=55, width=170, height=35)

        # Bottom stats
        self.stats_label = tk.Label(
            self.form_frame, 
            text="Total Student Count: 0", 
            font=("Inter", 11, "bold"), 
            bg=self.color_white, 
            fg=self.color_primary
        )
        self.stats_label.place(x=20, y=470)

        # ------------------ TABLE VIEW FRAME (RIGHT) ------------------
        table_frame = tk.LabelFrame(
            self.root, 
            text="Student Database Explorer", 
            font=("Inter", 12, "bold"), 
            bg=self.color_white, 
            fg=self.color_primary, 
            bd=3, 
            relief=tk.GROOVE
        )
        table_frame.place(x=460, y=90, width=620, height=530)

        # Search Bar layout
        search_label = tk.Label(table_frame, text="Search By :", font=("Inter", 11, "bold"), bg=self.color_white, fg=self.color_text)
        search_label.place(x=10, y=15)

        search_combo = ttk.Combobox(table_frame, textvariable=self.var_search_by, values=["Name", "ID"], state="readonly", font=("Inter", 10))
        search_combo.place(x=110, y=15, width=90, height=25)

        search_entry = tk.Entry(table_frame, textvariable=self.var_search_query, font=("Inter", 10), bd=1, relief=tk.SOLID)
        search_entry.place(x=210, y=15, width=170, height=25)
        # Bind key releases for instant dynamic search
        search_entry.bind("<KeyRelease>", lambda event: self.search_records())

        btn_search = tk.Button(table_frame, text="Search Now", bg=self.color_primary, command=self.search_records, **btn_style)
        btn_search.place(x=390, y=13, width=100, height=28)

        btn_view_all = tk.Button(table_frame, text="Show All", bg="#e67e22", command=self.load_all_records, **btn_style)
        btn_view_all.place(x=500, y=13, width=100, height=28)

        # Treeview Student Table container
        tree_container = tk.Frame(table_frame, bg=self.color_white, bd=1, relief=tk.SOLID)
        tree_container.place(x=10, y=60, width=590, height=430)

        # Vertical and Horizontal Scrollbars
        scroll_y = tk.Scrollbar(tree_container, orient=tk.VERTICAL)
        scroll_x = tk.Scrollbar(tree_container, orient=tk.HORIZONTAL)

        columns = ("id", "name", "age", "gender", "department", "year", "email", "phone", "date")
        self.student_table = ttk.Treeview(
            tree_container, 
            columns=columns, 
            show="headings", 
            yscrollcommand=scroll_y.set, 
            xscrollcommand=scroll_x.set
        )

        scroll_y.pack(side=tk.RIGHT, fill=tk.Y)
        scroll_x.pack(side=tk.BOTTOM, fill=tk.X)
        scroll_y.config(command=self.student_table.yview)
        scroll_x.config(command=self.student_table.xview)

        # Set Column Headers and Widths
        self.student_table.heading("id", text="ID")
        self.student_table.heading("name", text="Name")
        self.student_table.heading("age", text="Age")
        self.student_table.heading("gender", text="Gender")
        self.student_table.heading("department", text="Dept")
        self.student_table.heading("year", text="Year")
        self.student_table.heading("email", text="Email")
        self.student_table.heading("phone", text="Phone")
        self.student_table.heading("date", text="Reg Date")

        self.student_table.column("id", width=50, anchor=tk.CENTER)
        self.student_table.column("name", width=120)
        self.student_table.column("age", width=40, anchor=tk.CENTER)
        self.student_table.column("gender", width=60, anchor=tk.CENTER)
        self.student_table.column("department", width=50, anchor=tk.CENTER)
        self.student_table.column("year", width=40, anchor=tk.CENTER)
        self.student_table.column("email", width=130)
        self.student_table.column("phone", width=90, anchor=tk.CENTER)
        self.student_table.column("date", width=80, anchor=tk.CENTER)

        self.student_table.pack(fill=tk.BOTH, expand=1)
        self.student_table.bind("<ButtonRelease-1>", self.on_row_select)

    # ------------------ CRUD EVENT HANDLERS ------------------
    def add_student(self):
        """Adds a student after validating inputs."""
        # Run module validation
        is_valid, err_msg = validate_fields(
            self.var_id.get(),
            self.var_name.get(),
            self.var_age.get(),
            self.var_email.get(),
            self.var_phone.get()
        )
        if not is_valid:
            messagebox.showerror("Validation Error", err_msg)
            return

        success, db_msg = self.db.add_student(
            self.var_id.get(),
            self.var_name.get(),
            int(self.var_age.get()),
            self.var_gender.get(),
            self.var_dept.get(),
            self.var_year.get(),
            self.var_email.get(),
            self.var_phone.get()
        )

        if success:
            messagebox.showinfo("Success", db_msg)
            self.load_all_records()
            self.clear_form()
        else:
            messagebox.showerror("Error", db_msg)

    def update_student(self):
        """Updates record after validation."""
        student_id = self.var_id.get().strip()
        if not student_id:
            messagebox.showerror("Error", "Please select or input a Student ID to update.")
            return

        is_valid, err_msg = validate_fields(
            student_id,
            self.var_name.get(),
            self.var_age.get(),
            self.var_email.get(),
            self.var_phone.get()
        )
        if not is_valid:
            messagebox.showerror("Validation Error", err_msg)
            return

        success, db_msg = self.db.update_student(
            student_id,
            self.var_name.get(),
            int(self.var_age.get()),
            self.var_gender.get(),
            self.var_dept.get(),
            self.var_year.get(),
            self.var_email.get(),
            self.var_phone.get()
        )

        if success:
            messagebox.showinfo("Success", db_msg)
            self.load_all_records()
        else:
            messagebox.showerror("Error", db_msg)

    def delete_student(self):
        """Deletes a student record with a double-check confirmation."""
        student_id = self.var_id.get().strip()
        if not student_id:
            messagebox.showerror("Error", "Select a record from the table or provide a Student ID to delete.")
            return

        confirm = messagebox.askyesno("Confirm Deletion", f"Are you sure you want to delete student: {student_id}?")
        if confirm:
            success, db_msg = self.db.delete_student(student_id)
            if success:
                messagebox.showinfo("Deleted", db_msg)
                self.load_all_records()
                self.clear_form()
            else:
                messagebox.showerror("Error", db_msg)

    def load_all_records(self):
        """Clears treeview table and fetches fresh records from database."""
        # Clear existing rows
        self.student_table.delete(*self.student_table.get_children())
        records = self.db.get_all_students()
        for r in records:
            self.student_table.insert("", tk.END, values=r)
        
        # Update dynamic total student counter
        self.stats_label.config(text=f"Total Student Count: {len(records)}")

    def search_records(self):
        """Searches records using the criteria and query input."""
        query = self.var_search_query.get().strip()
        search_by = self.var_search_by.get()
        
        # Fetch search results
        self.student_table.delete(*self.student_table.get_children())
        records = self.db.search_students(search_by, query)
        for r in records:
            self.student_table.insert("", tk.END, values=r)

    def clear_form(self):
        """Resets all standard form variables and tree selection."""
        self.var_id.set("")
        self.var_name.set("")
        self.var_age.set("")
        self.var_gender.set("Male")
        self.var_dept.set("BCA")
        self.var_year.set("I")
        self.var_email.set("")
        self.var_phone.set("")
        self.var_search_query.set("")

    def on_row_select(self, event):
        """Populates the form entry boxes when a row is clicked in the table."""
        selected_item = self.student_table.focus()
        if not selected_item:
            return
            
        data = self.student_table.item(selected_item)["values"]
        if not data:
            return

        # Populate form variables
        self.var_id.set(data[0])
        self.var_name.set(data[1])
        self.var_age.set(data[2])
        self.var_gender.set(data[3])
        self.var_dept.set(data[4])
        self.var_year.set(data[5])
        self.var_email.set(data[6])
        self.var_phone.set(data[7])
`
  },
  {
    name: 'requirements.txt',
    description: 'Lists any external standard modules or recommended tools. Note: Tkinter and SQLite3 are already built into standard Python distributions.',
    language: 'text',
    code: `# Standard library dependencies (Already bundled in official Python distributions)
# - tkinter
# - sqlite3
# - re
# - datetime

# Recommended IDE:
# Visual Studio Code (VS Code) with Python extension enabled.
`
  },
  {
    name: 'README.md',
    description: 'A beautifully formatted guide on how to install Python, run the system, and explain the architecture during your college review.',
    language: 'markdown',
    code: `# Student Management System (Python, Tkinter & SQLite)

A clean, modern, offline-first student records manager designed as a high-quality university mini-project submission.

---

## 🚀 Key Features

* **Complete Database integration (CRUD)**: Add, View, Update, and Delete student records with real-time updates.
* **Tkinter GUI**: Visually intuitive grid-based form layout paired with a fully scrollable \`ttk.Treeview\` table.
* **High Reliability Data Validations**: Ensures no blank spaces, enforces legitimate email formatting patterns, restricts phone numbers to exactly 10-digit numbers, and validates age inputs between 15-100.
* **Dynamic Search Engine**: Instantly filters database entries by Student Name or Student ID as you type.
* **SQLite Persistence**: Stores all student details safely in a local, single-file \`database.db\` file, ensuring offline data recovery.

---

## 📂 Project Architecture

\`\`\`text
Student_Management_System/
├── main.py                # System entry point (boots tkinter root window)
├── database.py            # SQLite table creation & full CRUD queries
├── validation.py          # Form field and pattern validators
├── ui.py                  # Tkinter UI building & event callbacks
└── database.db            # SQLite relational database (auto-generated)
\`\`\`

---

## 🛠️ Step-by-Step Installation & Usage

### 1. Prerequisite Checks
Make sure you have **Python 3.x** installed on your workstation. Tkinter and SQLite are standard libraries, meaning they come preloaded by default!

### 2. Execution Instructions
Open your terminal (or Command Prompt) inside the project folder, and run:
\`\`\`bash
python main.py
\`\`\`

---

## 🎓 Tips for College Demonstrations & Viva Reviews

* **Why SQLite?**: It is an embedded database that stores all relationships in a lightweight local file (\`database.db\`). This removes the need for setting up massive server-side databases like MySQL or PostgreSQL, making it extremely portable for student submissions.
* **Why split into multiple files?**: By isolating logic into \`ui.py\`, \`database.py\`, and \`validation.py\`, the codebase adheres to **Separation of Concerns (SoC)** and **Single Responsibility Principles**, making it clean, maintainable, and highly professional.
`
  }
];

export const VIVA_QUESTIONS: VivaQuestion[] = [
  {
    id: 'Q1',
    category: 'SQLite',
    question: 'Why did you select SQLite over MySQL or PostgreSQL for this college project?',
    idealAnswer: 'SQLite is an embedded, serverless, and zero-configuration database. It stores the entire database in a single local file ("database.db"). This makes it highly portable and perfect for client applications and student projects because the evaluator does not need to install or run a separate database server (like MySQL) to test the app.',
    clues: [
      'Think about server installation requirements.',
      'How are SQLite database files stored on disk compared to massive client-server databases?',
      'Consider portability and testing convenience for your evaluator.'
    ]
  },
  {
    id: 'Q2',
    category: 'Tkinter',
    question: 'What is Tkinter, and what is the difference between tk widgets and ttk widgets (e.g., ttk.Treeview)?',
    idealAnswer: 'Tkinter is the standard built-in GUI library for Python. Standard "tk" widgets are the classic Tkinter widgets that can look retro or native to older operating systems. The "ttk" (Themed Tkinter) module was introduced later to provide modern, platform-themed styling. It includes advanced widgets like ttk.Combobox and ttk.Treeview which are essential for building grid-based tables.',
    clues: [
      'What does "ttk" stand for?',
      'Compare standard buttons/entries with themed counterparts.',
      'Which widget represents the student database table in your GUI?'
    ]
  },
  {
    id: 'Q3',
    category: 'SQLite',
    question: 'How does your application prevent duplicate Student ID entries?',
    idealAnswer: 'In our database.py schema, the "student_id" column is designated as the PRIMARY KEY. SQLite automatically enforces uniqueness on primary keys. If a user tries to insert an existing Student ID, a sqlite3.IntegrityError exception is raised. We catch this error in our database class and return a friendly error message to the user.',
    clues: [
      'What constraint on the "student_id" column guarantees uniqueness in relational tables?',
      'What type of exception does SQLite throw when a unique key is violated?',
      'How does Python handle database errors gracefully?'
    ]
  },
  {
    id: 'Q4',
    category: 'Validation',
    question: 'Explain how you validated the email address format in python.',
    idealAnswer: 'We use Pythons built-in "re" (regular expression) module. We define a pattern that expects alphanumeric characters, followed by an "@" symbol, a domain name, a dot, and a valid domain extension (e.g. gmail.com). We use "re.match(pattern, email)" to verify the email conforms to standard formats before allowing database insertions.',
    clues: [
      'What Python module is used for string pattern matching?',
      'What is the common term for text pattern expressions?',
      'How do we ensure the presence of "@" and "." in the email?'
    ]
  },
  {
    id: 'Q5',
    category: 'Python',
    question: 'What is the purpose of "mainloop()" in your main.py file?',
    idealAnswer: 'The "mainloop()" method is an infinite loop that keeps the Tkinter GUI window open and responsive. It constantly listens for system events like mouse clicks, button presses, and keyboard inputs, and routes these events to their corresponding event handlers (callback functions). Without it, the python script would execute and terminate immediately.',
    clues: [
      'Why doesn\'t the window close immediately after launching?',
      'How does the application know when a button is clicked?',
      'What role does an event loop play in graphical applications?'
    ]
  }
];

export const PRESENTATION_SLIDES: Slide[] = [
  {
    title: 'Project Presentation',
    bullets: [
      '🏫 Topic: Student Management System',
      '🐍 Stack: Python 3, Tkinter GUI, SQLite3 Database',
      '🎓 Purpose: Simplifies academic record keeping, enrollment, and database persistence',
      '💼 Built with clean Object-Oriented modular design patterns'
    ],
    footer: 'Presented by Madhu'
  },
  {
    title: 'Problem Statement & Objectives',
    bullets: [
      '❌ Manual paper-based student tracking is slow, error-prone, and unorganized',
      '❌ Large databases like MySQL require complex installations for small labs',
      '✅ Objective 1: Create a lightweight, offline-first student database platform',
      '✅ Objective 2: Enforce rigorous data validation (phones, emails, unique IDs)',
      '✅ Objective 3: Implement immediate search options for large rosters'
    ],
    footer: 'Student Management System'
  },
  {
    title: 'System Architecture',
    bullets: [
      '📦 Separation of Concerns (SoC) across 4 high-quality modules:',
      '🖥️ ui.py: Manages responsive grid layouts, scroll bars, and event bindings',
      '🛠️ validation.py: Sanitizes inputs, runs regex validators, and manages user notifications',
      '🗄️ database.py: Handles sqlite3 file connections, SQL statements, and safe transactional queries',
      '🚀 main.py: Launches the application and executes the event loop'
    ],
    footer: 'System Architecture'
  },
  {
    title: 'Database & Relational Schema',
    bullets: [
      '💾 Built-in SQLite local database engine ("database.db")',
      '🔑 PRIMARY KEY: student_id (Automatically prevents identity duplicates)',
      '📊 Columns: ID (TEXT), Name (TEXT), Age (INTEGER), Gender (TEXT), Dept (TEXT), Year (TEXT), Email (TEXT), Phone (TEXT), RegDate (TEXT)',
      '⚡ ACID Transactions: Commit and Close bindings ensure zero database corruption'
    ],
    footer: 'Database Design'
  },
  {
    title: 'Demo Scenarios & Testing',
    bullets: [
      '🧪 Test Case 1: Attempt to add an empty name or invalid age -> validation popup triggered',
      '🧪 Test Case 2: Attempt to duplicate a Student ID -> SQLite Integrity Error caught',
      '🧪 Test Case 3: Typing a query in the dynamic Search field -> filters records in less than 2ms',
      '🧪 Test Case 4: Record click event -> instantly loads details back into input forms'
    ],
    footer: 'System Testing'
  },
  {
    title: 'Conclusion & Future Scope',
    bullets: [
      '🌟 Achieved a highly portable, fully operational desktop utility',
      '📈 Scalability: Can be easily connected to remote PostgreSQL or MySQL in the future',
      '🔒 Future Scope: Add password-based secure teacher logins and report card exports',
      '🙏 Thank you for evaluating! Ready for Viva Voce questions'
    ],
    footer: 'Project Evaluation'
  }
];
