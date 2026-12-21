const STORAGE_KEY = 'student-management-data';

const initialStudents = [
  { id: 'STU1001', name: 'Aarav Sharma', email: 'aarav.sharma@example.com', phone: '+91 98765 43210', course: 'Computer Science', status: 'Active', createdAt: '2026-12-18T09:30:00.000Z' },
  { id: 'STU1002', name: 'Diya Reddy', email: 'diya.reddy@example.com', phone: '+91 98765 43211', course: 'Data Science', status: 'Active', createdAt: '2026-12-17T11:00:00.000Z' },
  { id: 'STU1003', name: 'Ishaan Patel', email: 'ishaan.patel@example.com', phone: '+91 98765 43212', course: 'UI/UX Design', status: 'Inactive', createdAt: '2026-12-15T08:15:00.000Z' },
  { id: 'STU1004', name: 'Meera Nair', email: 'meera.nair@example.com', phone: '+91 98765 43213', course: 'Computer Science', status: 'Active', createdAt: '2026-12-14T13:45:00.000Z' },
  { id: 'STU1005', name: 'Kabir Verma', email: 'kabir.verma@example.com', phone: '+91 98765 43214', course: 'Business Analytics', status: 'Active', createdAt: '2026-12-12T10:20:00.000Z' },
  { id: 'STU1006', name: 'Ananya Rao', email: 'ananya.rao@example.com', phone: '+91 98765 43215', course: 'Data Science', status: 'Inactive', createdAt: '2026-12-10T07:10:00.000Z' }
];

export function getStudents() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.error('Could not read student data from Local Storage:', error);
  }
  return initialStudents;
}

export function saveStudents(students) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (error) {
    console.error('Could not save student data to Local Storage:', error);
  }
}