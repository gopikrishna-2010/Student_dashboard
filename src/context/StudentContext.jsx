import { createContext, useEffect, useMemo, useState } from 'react';
import { getStudents, saveStudents } from '../services/studentService';

export const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => getStudents());

  useEffect(() => {
    saveStudents(students);
  }, [students]);

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
      createdAt: new Date().toISOString(),
    };
    setStudents((current) => [newStudent, ...current]);
    return newStudent;
  };

  const value = useMemo(() => ({ students, addStudent }), [students]);
  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}