// src/components/StudentCard.jsx
import React from 'react';
import './StudentCard.css';

const StudentCard = ({ student }) => {
  return (
    <div className="card">
      <img src={student.image} alt={student.name} className="avatar" />
      <h3>{student.name}</h3>
      <p><strong>Identificación:</strong> {student.id}</p>
      <p><strong>Correo electrónico:</strong> {student.email || "No proporcionado"}</p>
      <p><strong>Fecha de creación:</strong> {student.creationDate}</p>
    </div>
  );
};

export default StudentCard;
