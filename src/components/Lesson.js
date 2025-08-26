
import React from 'react';

function Lesson({ lesson }) {
  if (!lesson) {
    return (
      <div className="lesson-container">
        <h2>Vibe Coding에 오신 것을 환영합니다!</h2>
        <p>왼쪽 메뉴에서 학습할 강의를 선택해주세요.</p>
      </div>
    );
  }

  return (
    <div className="lesson-container">
      <h1>{lesson.title}</h1>
      <div className="lesson-content">
        {lesson.content.explanation.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        
        <hr />

        <h3>실습 단계</h3>
        {lesson.content.steps.map((step, index) => (
          <div key={index} className="lesson-step">
            <h4>{index + 1}. {step.title}</h4>
            <p>{step.description}</p>
            {step.code && (
              <pre><code>{step.code}</code></pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Lesson;
