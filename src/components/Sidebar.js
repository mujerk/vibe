
import React from 'react';

function Sidebar({ curriculum, selectedLesson, onSelectLesson }) {
  return (
    <nav className="sidebar">
      <h2>Vibe Coding</h2>
      <ul>
        {curriculum.map(lesson => (
          <li 
            key={lesson.id} 
            className={selectedLesson && selectedLesson.id === lesson.id ? 'active' : ''}
            onClick={() => onSelectLesson(lesson)}
          >
            {lesson.title}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
