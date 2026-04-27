// lib/data.js

// ========== بيانات الكتب ==========
export const booksData = [
  { id: "BK-101", title: "مقدمة في علم البيانات", author: "د. خالد المنصور", category: "تكنولوجيا", status: "متاح", description: "كتاب شامل يقدم أساسيات علم البيانات وتحليل البيانات باستخدام الأدوات الحديثة", publisher: "دار المعارف", year: "2023", copies: 5, availableCopies: 3 },
  { id: "BK-102", title: "تاريخ الأندلس المفقود", author: "أحمد صالح", category: "تاريخ", status: "متاح", description: "رحلة تاريخية في عصر الأندلس الذهبي وحضارتها المزدهرة", publisher: "دار الشروق", year: "2022", copies: 3, availableCopies: 2 },
  { id: "BK-103", title: "روائع الأدب العربي", author: "طه حسين", category: "أدب", status: "متاح", description: "مجموعة من أعظم الأعمال الأدبية في التاريخ العربي", publisher: "دار الآداب", year: "2021", copies: 4, availableCopies: 4 },
  { id: "BK-104", title: "أساسيات الفيزياء الحديثة", author: "ستيفن هوكنغ (مترجم)", category: "علوم", status: "متاح", description: "مدخل إلى مفاهيم الفيزياء الحديثة والنظرية النسبية", publisher: "دار الساقي", year: "2022", copies: 2, availableCopies: 1 },
  { id: "BK-105", title: "إدارة الوقت والذات", author: "إبراهيم الفقي", category: "تطوير ذات", status: "صيانة", description: "تقنيات وأساليب لإدارة الوقت وتحقيق الأهداف الشخصية", publisher: "دار المعرفة", year: "2020", copies: 3, availableCopies: 0 },
  { id: "BK-106", title: "فن الحرب", author: "سون تزو", category: "فلسفة", status: "متاح", description: "كتاب خالد في الاستراتيجية والحكمة القتالية", publisher: "دار الكتاب العربي", year: "2019", copies: 5, availableCopies: 4 },
  { id: "BK-107", title: "الخوارزميات المتقدمة", author: "د. محمد النجار", category: "تكنولوجيا", status: "متاح", description: "دراسة متقدمة في تصميم وتحليل الخوارزميات", publisher: "دار التقنية", year: "2023", copies: 3, availableCopies: 3 },
  { id: "BK-108", title: "SQL قواعد البيانات", author: "ريان أحمد", category: "تكنولوجيا", status: "متاح", description: "دليل عملي لتعلم SQL وإدارة قواعد البيانات", publisher: "دار البرمجة", year: "2022", copies: 4, availableCopies: 2 },
  { id: "BK-109", title: "الذكاء الاصطناعي", author: "د. سعيد المنصوري", category: "تكنولوجيا", status: "متاح", description: "مدخل شامل إلى عالم الذكاء الاصطناعي وتعلم الآلة", publisher: "دار التقنية", year: "2023", copies: 5, availableCopies: 5 },
  { id: "BK-110", title: "فلسفة الجمال", author: "د. زكي نجيب محمود", category: "فلسفة", status: "متاح", description: "دراسة فلسفية لمفهوم الجمال في الفن والحياة", publisher: "دار المعارف", year: "2020", copies: 2, availableCopies: 2 },
];

// ========== بيانات الطلبات ==========
export let requestsData = [
  { id: "REQ-001", memberId: "MBR-001", memberName: "عبدالله السالم", bookId: "BK-101", bookTitle: "مقدمة في علم البيانات", type: "استعارة", status: "مكتمل", date: "2024-01-15", dueDate: "2024-02-15", avatar: "ع" },
  { id: "REQ-002", memberId: "MBR-002", memberName: "فاطمة الزهراء", bookId: "BK-102", bookTitle: "تاريخ الأندلس المفقود", type: "استعارة", status: "قيد الانتظار", date: "2024-01-20", dueDate: "2024-02-20", avatar: "ف" },
  { id: "REQ-003", memberId: "MBR-003", memberName: "يوسف علي", bookId: "BK-103", bookTitle: "روائع الأدب العربي", type: "إرجاع", status: "مكتمل", date: "2024-01-25", dueDate: null, avatar: "ي" },
  { id: "REQ-004", memberId: "MBR-004", memberName: "نورة عبدالله", bookId: "BK-104", bookTitle: "أساسيات الفيزياء الحديثة", type: "استعارة", status: "مرفوض", date: "2024-01-28", dueDate: null, avatar: "ن" },
  { id: "REQ-005", memberId: "MBR-005", memberName: "عمر خالد", bookId: "BK-105", bookTitle: "إدارة الوقت والذات", type: "استعارة", status: "متأخر", date: "2024-01-10", dueDate: "2024-02-10", avatar: "ع" },
  { id: "REQ-006", memberId: "MBR-006", memberName: "سارة أحمد", bookId: "BK-106", bookTitle: "فن الحرب", type: "استعارة", status: "قيد الانتظار", date: "2024-01-30", dueDate: "2024-03-01", avatar: "س" },
];

// ========== بيانات المستخدمين (الأعضاء) ==========
export let membersData = [
  { id: "MBR-001", name: "عبدالله السالم", email: "abdullah@example.com", phone: "0501234580", membershipType: "ذهبي", status: "نشط", joinDate: "2024-01-10", borrowedBooks: 12, avatar: "ع", password: "123456", username: "abdullah" },
  { id: "MBR-002", name: "فاطمة الزهراء", email: "fatima@example.com", phone: "0501234581", membershipType: "فضي", status: "نشط", joinDate: "2024-02-15", borrowedBooks: 8, avatar: "ف", password: "123456", username: "fatima" },
  { id: "MBR-003", name: "يوسف علي", email: "yousef@example.com", phone: "0501234582", membershipType: "أساسي", status: "نشط", joinDate: "2024-03-20", borrowedBooks: 5, avatar: "ي", password: "123456", username: "yousef" },
  { id: "MBR-004", name: "نورة عبدالله", email: "noura@example.com", phone: "0501234583", membershipType: "ذهبي", status: "معطل", joinDate: "2024-01-25", borrowedBooks: 3, avatar: "ن", password: "123456", username: "noura" },
  { id: "MBR-005", name: "عمر خالد", email: "omar@example.com", phone: "0501234584", membershipType: "فضي", status: "نشط", joinDate: "2024-04-01", borrowedBooks: 15, avatar: "ع", password: "123456", username: "omar" },
  { id: "MBR-006", name: "سارة أحمد", email: "sara@example.com", phone: "0501234585", membershipType: "أساسي", status: "نشط", joinDate: "2024-04-10", borrowedBooks: 2, avatar: "س", password: "123456", username: "sara" },
];

// ========== بيانات الموظفين (بما فيهم الأدمن) ==========
export const employeesData = [
  { id: "EMP-001", name: "أحمد محمد", email: "ahmed@library.com", phone: "0501234567", role: "مدير النظام", status: "نشط", joinDate: "2024-01-15", avatar: "أ", password: "123456", username: "ahmed" },
  { id: "EMP-002", name: "سارة أحمد", email: "sara@library.com", phone: "0501234568", role: "أمين مكتبة", status: "نشط", joinDate: "2024-02-20", avatar: "س", password: "123456", username: "sara_ahmed" },
  { id: "EMP-003", name: "محمد علي", email: "mohamed@library.com", phone: "0501234569", role: "أمين مكتبة", status: "إجازة", joinDate: "2024-03-10", avatar: "م", password: "123456", username: "mohamed" },
  { id: "EMP-004", name: "نورا خالد", email: "nora@library.com", phone: "0501234570", role: "مسؤول إعارة", status: "نشط", joinDate: "2024-04-05", avatar: "ن", password: "123456", username: "nora" },
  { id: "EMP-005", name: "خالد يوسف", email: "khaled@library.com", phone: "0501234571", role: "مسؤول إعارة", status: "غير نشط", joinDate: "2024-01-30", avatar: "خ", password: "123456", username: "khaled" },
  // مستخدم الأدمن الرئيسي
  { id: "ADMIN-001", name: "مدير النظام", email: "admin@library.com", phone: "0500000000", role: "مدير النظام", status: "نشط", joinDate: "2024-01-01", avatar: "م", password: "admin123", username: "admin" },
];

// ========== دوال مساعدة للطلبات ==========

// إضافة طلب جديد
export function addRequest(request) {
  const newRequest = {
    ...request,
    id: `REQ-${String(requestsData.length + 1).padStart(3, '0')}`,
    date: new Date().toISOString().split('T')[0],
  };
  requestsData.push(newRequest);
  return newRequest;
}

// تحديث حالة الطلب
export function updateRequestStatus(requestId, status) {
  const request = requestsData.find(r => r.id === requestId);
  if (request) {
    request.status = status;
    return true;
  }
  return false;
}

// جلب طلبات مستخدم معين
export function getUserRequests(memberId) {
  return requestsData.filter(r => r.memberId === memberId);
}

// الحصول على كتاب بواسطة المعرف
export function getBookById(bookId) {
  return booksData.find(b => b.id === bookId);
}

// تحديث عدد نسخ الكتاب (زيادة أو نقصان)
export function updateBookCopies(bookId, change) {
  const book = booksData.find(b => b.id === bookId);
  if (book && book.availableCopies + change >= 0 && book.availableCopies + change <= book.copies) {
    book.availableCopies += change;
    book.status = book.availableCopies > 0 ? "متاح" : "صيانة";
    return true;
  }
  return false;
}

// الحصول على الكتب المتاحة
export function getAvailableBooks() {
  return booksData.filter(b => b.status === "متاح" && b.availableCopies > 0);
}

// ========== دوال تسجيل الدخول وإنشاء حساب ==========

// تسجيل الدخول (يدعم الأدمن والطلاب)
export function loginUser(identifier, password, role) {
  // حالة: تسجيل الدخول كأدمن
  if (role === "admin") {
    const user = employeesData.find(
      (user) => (user.username === identifier || user.email === identifier) && user.password === password && user.status === "نشط"
    );
    if (user) {
      return { ...user, userType: "admin", role: "admin" };
    }
  } 
  // حالة: تسجيل الدخول كطالب
  else if (role === "student") {
    const user = membersData.find(
      (user) => (user.username === identifier || user.email === identifier) && user.password === password && user.status === "نشط"
    );
    if (user) {
      return { ...user, userType: "student", role: "student" };
    }
  }
  
  return null; // فشل تسجيل الدخول
}

// إنشاء حساب طالب جديد
export function registerUser(userData) {
  // التحقق من وجود المستخدم مسبقاً
  const existingUser = membersData.find(
    (user) => user.email === userData.email || user.username === userData.username
  );
  
  if (existingUser) {
    return { success: false, message: "البريد الإلكتروني أو اسم المستخدم موجود مسبقاً" };
  }
  
  // إنشاء معرف جديد
  const newId = `MBR-${String(membersData.length + 1).padStart(3, '0')}`;
  const newUser = {
    id: newId,
    name: userData.name,
    email: userData.email,
    phone: userData.phone || "",
    membershipType: "أساسي",
    status: "نشط",
    joinDate: new Date().toISOString().split('T')[0],
    borrowedBooks: 0,
    avatar: userData.name.charAt(0),
    password: userData.password,
    username: userData.username,
  };
  
  membersData.push(newUser);
  return { success: true, user: { ...newUser, userType: "student", role: "student" } };
}

// ========== دوال إدارة الأعضاء (CRUD) ==========

// جلب جميع الأعضاء
export function getMembers() {
  return membersData;
}

// إضافة عضو جديد
export function addMember(member) {
  const newId = `MBR-${String(membersData.length + 1).padStart(3, '0')}`;
  const newMember = {
    id: newId,
    ...member,
    joinDate: new Date().toISOString().split('T')[0],
    borrowedBooks: 0,
    avatar: member.name.charAt(0),
    status: "نشط",
  };
  membersData.push(newMember);
  return newMember;
}

// تحديث بيانات عضو
export function updateMember(id, updatedData) {
  const index = membersData.findIndex(m => m.id === id);
  if (index !== -1) {
    membersData[index] = { ...membersData[index], ...updatedData };
    return membersData[index];
  }
  return null;
}

// حذف عضو
export function deleteMember(id) {
  const index = membersData.findIndex(m => m.id === id);
  if (index !== -1) {
    return membersData.splice(index, 1)[0];
  }
  return null;
}

// ========== دوال إدارة الموظفين (CRUD) ==========

// جلب جميع الموظفين
export function getEmployees() {
  return employeesData;
}

// إضافة موظف جديد
export function addEmployee(employee) {
  const newId = `EMP-${String(employeesData.length + 1).padStart(3, '0')}`;
  const newEmployee = {
    id: newId,
    ...employee,
    joinDate: new Date().toISOString().split('T')[0],
    avatar: employee.name.charAt(0),
  };
  employeesData.push(newEmployee);
  return newEmployee;
}

// تحديث بيانات موظف
export function updateEmployee(id, updatedData) {
  const index = employeesData.findIndex(e => e.id === id);
  if (index !== -1) {
    employeesData[index] = { ...employeesData[index], ...updatedData };
    return employeesData[index];
  }
  return null;
}

// حذف موظف
export function deleteEmployee(id) {
  const index = employeesData.findIndex(e => e.id === id);
  if (index !== -1) {
    return employeesData.splice(index, 1)[0];
  }
  return null;
}

// ========== دوال إدارة الكتب (CRUD) ==========

// إضافة كتاب جديد
export function addBook(book) {
  const newId = `BK-${String(booksData.length + 101).padStart(3, '0')}`;
  const newBook = {
    id: newId,
    ...book,
    copies: book.copies || 1,
    availableCopies: book.availableCopies !== undefined ? book.availableCopies : (book.copies || 1),
    status: book.status || (book.availableCopies > 0 ? "متاح" : "صيانة"),
  };
  booksData.push(newBook);
  return newBook;
}

// تحديث بيانات كتاب
export function updateBook(id, updatedData) {
  const index = booksData.findIndex(b => b.id === id);
  if (index !== -1) {
    booksData[index] = { ...booksData[index], ...updatedData };
    return booksData[index];
  }
  return null;
}

// حذف كتاب
export function deleteBook(id) {
  const index = booksData.findIndex(b => b.id === id);
  if (index !== -1) {
    return booksData.splice(index, 1)[0];
  }
  return null;
}