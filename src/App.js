// src/App.jsx
import React from 'react';
import StudentCard from './components/StudentCard';
import './App.css';

const students = [
  {
    id: 1,
    name: "Cesar",
    email: "cesar@gmail.com",
    creationDate: "2025",
    image: "https://api.dicebear.com/7.x/adventurer/png?seed=Arthur+Keebler"
  },
  {
    id: 2,
    name: "Hilda",
    email: "hilda@gmail.com",
    creationDate: "2025",
    image: "https://api.dicebear.com/7.x/adventurer/png?seed=Hilda+Cummings"
  },
  {
    id: 3,
    name: "Safiro",
    email: "safi@gmail.com",
    creationDate: "2025",
    image: "https://api.dicebear.com/7.x/adventurer/png?seed=Dora+Schiller+V"
  },
  {
    id: 4,
    name: "Maicol",
    email: "maicol@gmail.com",
    creationDate: "2025",
    image: "https://api.dicebear.com/7.x/adventurer/png?seed=Frank+Harvey"
  },
  {
    id: 5,
    name: "Maria",
    email: "mari@gmail.com",
    creationDate: "2025",
    image: "https://api.dicebear.com/7.x/adventurer/png?seed=Marlene+Herzog"
  },
  {
    id: 6,
    name: "Sara",
    email: "saris@gmail.com",
    creationDate: "2025",
    image: "https://api.dicebear.com/7.x/adventurer/png?seed=Raquel+Berge"
  },
  {
    id: 7,
    name: "Leidy",
    email: "lei@gmail.com",
    creationDate: "2025",
    image: "https://api.dicebear.com/7.x/adventurer/png?seed=Lynn+Blanda"
  },
  {
    id: 8,
    name: "Santiago",
    email: "santi@gmail.com",
    creationDate: "2025",
    image: "https://api.dicebear.com/7.x/adventurer/png?seed=Lionel+Schroder"
  },
  {
    id: 9,
    name: "Sofia",
    email: "sofi@gmail.com",
    creationDate: "2025",
    image: "https://api.dicebear.com/7.x/adventurer/png?seed=Kristina+Zemlak"
  },
];





function App() {
  return (
    <div className="app">
      <h1>Lista de Alumnos</h1>
      <div className="grid">
        {students.map(student => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}

export default App;
