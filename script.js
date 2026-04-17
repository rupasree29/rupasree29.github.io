const app = (function() {
    // State
    const STORAGE_KEY = 'vignan_attendance_db';
    let db = {
        students: [],
        teachers: [
            { id: '2248', name: 'Murali Sir' },
            { id: '3328', name: 'Sameera Ma\'am' },
            { id: '6678', name: 'Ramesh Sir' },
            { id: '9929', name: 'Suresh Sir' },
            { id: '7777', name: 'Kavitha Ma\'am' },
            { id: '88898', name: 'Raju Sir' }
        ]
    };
    
    let currentTeacher = null;

    // Constants
    const SECTIONS = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V'];
    const FIRST_NAMES = ["Aarav", "Rahul", "Vikram", "Sneha", "Karthik", "Priya", "Anjali", "Ravi", "Amit", "Neha", 
                         "Pooja", "Arjun", "Karan", "Siddharth", "Nisha", "Roshni", "Varun", "Tarun", "Aditya", "Rohan", 
                         "Sanjay", "Anil", "Sunil", "Meera", "Swati", "Kavya", "Divya", "Shruti", "Akash", "Gautam", 
                         "Nitin", "Prashant", "Deepak", "Vishal", "Vivek", "Ajay", "Vijay", "Ashok", "Suresh", "Ramesh"];
    
    // Hardcoded test cases from prompt
    const TEST_CASES = {
        "24FI040062": "Rupasree",
        "24FI040054": "Monica",
        "24FI040035": "Srujana",
        "24FI040593": "Manognasa",
        "24FI040362": "Lakshmi Sri"
    };

    const BATCHES = [
        { year: 1, prefix: '25FI04' },
        { year: 2, prefix: '24FI04' },
        { year: 3, prefix: '23FI04' },
        { year: 4, prefix: '22FI04' }
    ];

    // --- Initialization & Database Generation ---

    function init() {
        const loading = document.getElementById('loading-overlay');
        
        // Use setTimeout to allow UI to render loading screen before heavy generation
        setTimeout(() => {
            const storedDb = localStorage.getItem(STORAGE_KEY);
            if (storedDb) {
                db = JSON.parse(storedDb);
            } else {
                generateDatabase();
            }

            populateTeacherGrid();
            populateSectionDropdown();
            
            loading.style.opacity = '0';
            setTimeout(() => loading.style.display = 'none', 500);
        }, 100);
    }

    function generateDatabase() {
        console.log("Generating database...");
        let students = [];

        BATCHES.forEach(batch => {
            let rollCounter = 1;
            // 22 sections * 70 students = 1540 students per year
            SECTIONS.forEach(section => {
                for (let i = 0; i < 70; i++) {
                    // Format number to 4 digits (e.g., 0001)
                    const rollStr = rollCounter.toString().padStart(4, '0');
                    const regNo = `${batch.prefix}${rollStr}`;
                    
                    let name = TEST_CASES[regNo] || FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)] + " " + String.fromCharCode(65 + Math.floor(Math.random() * 26));
                    
                    // Generate random marks and attendance
                    const t1 = Math.floor(Math.random() * 41) + 60; // 60-100
                    const t2 = Math.floor(Math.random() * 41) + 60;
                    const t3 = Math.floor(Math.random() * 41) + 60;
                    const avg = ((t1 + t2 + t3) / 3).toFixed(1);
                    const attendance = Math.floor(Math.random() * 31) + 70; // 70-100%
                    
                    // Random 10 digit phone
                    const phone = "9" + Math.floor(100000000 + Math.random() * 900000000).toString();

                    students.push({
                        regNo: regNo,
                        name: name,
                        year: batch.year,
                        section: section,
                        attendance: attendance,
                        marks: { t1, t2, t3 },
                        average: avg,
                        counselor: "Muraleshwar",
                        counselorPhone: phone
                    });
                    
                    rollCounter++;
                }
            });
        });

        db.students = students;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
            console.log(`Database generated and saved with ${students.length} students.`);
        } catch(e) {
            console.error("LocalStorage quota exceeded or disabled. App will run in-memory only.");
        }
    }

    // --- UI Population ---

    function populateTeacherGrid() {
        const grid = document.getElementById('teacher-id-grid');
        grid.innerHTML = '';
        db.teachers.forEach(teacher => {
            const btn = document.createElement('button');
            btn.className = 'teacher-btn';
            btn.textContent = teacher.id;
            btn.onclick = () => loginTeacher(teacher);
            grid.appendChild(btn);
        });
    }

    function populateSectionDropdown() {
        const select = document.getElementById('t-section');
        select.innerHTML = '';
        SECTIONS.forEach(sec => {
            const opt = document.createElement('option');
            opt.value = sec;
            opt.textContent = `Section ${sec}`;
            select.appendChild(opt);
        });
    }

    // --- View Navigation ---

    function showView(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(viewId).classList.add('active');
        
        // Clear inputs on view change
        if (viewId === 'view-home') {
            document.getElementById('student-reg-input').value = '';
            document.getElementById('parent-reg-input').value = '';
            document.getElementById('student-login-error').textContent = '';
            document.getElementById('parent-login-error').textContent = '';
            currentTeacher = null;
            document.getElementById('attendance-sheet-container').classList.add('hidden');
        }
    }

    function logout() {
        showView('view-home');
    }

    // --- Student Logic ---

    function loginStudent() {
        const regNo = document.getElementById('student-reg-input').value.trim().toUpperCase();
        const errorEl = document.getElementById('student-login-error');
        
        if (!regNo) {
            errorEl.textContent = "Please enter a Registration Number.";
            return;
        }

        const student = db.students.find(s => s.regNo === regNo);
        
        if (student) {
            errorEl.textContent = "";
            renderDashboard(student, 'student');
            showView('view-student-dashboard');
        } else {
            errorEl.textContent = "Student not found. Check Registration Number.";
        }
    }

    // --- Parent Logic ---

    function loginParent() {
        const regNo = document.getElementById('parent-reg-input').value.trim().toUpperCase();
        const errorEl = document.getElementById('parent-login-error');
        
        if (!regNo) {
            errorEl.textContent = "Please enter a Registration Number.";
            return;
        }

        const student = db.students.find(s => s.regNo === regNo);
        
        if (student) {
            errorEl.textContent = "";
            renderDashboard(student, 'parent');
            showView('view-parent-dashboard');
        } else {
            errorEl.textContent = "Student not found. Check Registration Number.";
        }
    }

    // Render Student/Parent Dashboard
    function renderDashboard(student, role) {
        const prefix = role === 'student' ? 'student' : 'parent';
        
        document.getElementById(`${prefix}-profile-details`).innerHTML = `
            <div class="detail-item"><strong>Name:</strong> ${student.name}</div>
            <div class="detail-item"><strong>Reg No:</strong> ${student.regNo}</div>
            <div class="detail-item"><strong>Year:</strong> ${student.year}</div>
            <div class="detail-item"><strong>Section:</strong> ${student.section}</div>
            <div class="detail-item"><strong>Counselor:</strong> ${student.counselor}</div>
            <div class="detail-item"><strong>Counselor Ph:</strong> ${student.counselorPhone}</div>
        `;
        
        const attEl = document.getElementById(`${prefix}-att-val`);
        attEl.textContent = `${student.attendance}%`;
        attEl.style.color = student.attendance < 75 ? 'var(--danger-color)' : 'var(--success-color)';

        document.getElementById(`${prefix}-avg-val`).textContent = `${student.average}`;
        
        document.getElementById(`${prefix}-marks-body`).innerHTML = `
            <tr>
                <td>${student.marks.t1}</td>
                <td>${student.marks.t2}</td>
                <td>${student.marks.t3}</td>
            </tr>
        `;
    }

    // --- Teacher Logic ---

    function loginTeacher(teacher) {
        currentTeacher = teacher;
        document.getElementById('teacher-welcome-msg').textContent = `Welcome, ${teacher.name}`;
        document.getElementById('attendance-sheet-container').classList.add('hidden');
        showView('view-teacher-dashboard');
    }

    function loadAttendanceSheet() {
        const year = parseInt(document.getElementById('t-year').value);
        const section = document.getElementById('t-section').value;
        const subject = document.getElementById('t-subject').value.trim();
        
        if (!subject) {
            alert("Please enter a subject.");
            return;
        }

        const classStudents = db.students.filter(s => s.year === year && s.section === section);
        
        // Sort by Roll Number (RegNo)
        classStudents.sort((a, b) => a.regNo.localeCompare(b.regNo));

        const tbody = document.getElementById('attendance-sheet-body');
        tbody.innerHTML = '';

        if (classStudents.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3">No students found for this class.</td></tr>';
        } else {
            classStudents.forEach(student => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><input type="checkbox" checked class="att-checkbox" data-reg="${student.regNo}"></td>
                    <td>${student.regNo}</td>
                    <td>${student.name}</td>
                `;
                tbody.appendChild(tr);
            });
        }

        document.getElementById('attendance-sheet-container').classList.remove('hidden');
    }

    // --- Modal Logic ---

    function showSubmitPopup() {
        const overlay = document.getElementById('modal-overlay');
        overlay.classList.add('active');
    }

    function handleModalAction(action) {
        const overlay = document.getElementById('modal-overlay');
        overlay.classList.remove('active');

        if (action === 'submit') {
            // In a real app, we'd save attendance to DB here
            alert("Attendance successfully submitted offline!");
            document.getElementById('attendance-sheet-container').classList.add('hidden');
        } else if (action === 'exit') {
            document.getElementById('attendance-sheet-container').classList.add('hidden');
        } else if (action === 'logout') {
            logout();
        }
    }

    // Run init on load
    window.addEventListener('DOMContentLoaded', init);

    // Public API
    return {
        showView,
        loginStudent,
        loginParent,
        loginTeacher,
        loadAttendanceSheet,
        showSubmitPopup,
        handleModalAction,
        logout
    };
})();
