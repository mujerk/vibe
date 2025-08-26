import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Lesson from './components/Lesson';
import { curriculum } from './curriculum';

function App() {
  const [selectedLesson, setSelectedLesson] = useState(null);

  return (
    <div className="app-container">
      <Sidebar 
        curriculum={curriculum} 
        selectedLesson={selectedLesson}
        onSelectLesson={setSelectedLesson} 
      />
      <main className="lesson-main">
        <Lesson lesson={selectedLesson} />
      </main>
    </div>
  );
}

export default App;