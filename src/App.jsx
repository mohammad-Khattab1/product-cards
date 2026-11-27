import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import CourseDetails from './components/CourseDetails.jsx';
import CourseForm from './components/CourseForm.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<CourseForm />} />
      <Route path="/course-details" element={<CourseDetails />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
