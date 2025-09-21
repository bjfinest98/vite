import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FormPage from './pages/Form';
import CourseCard from './pages/CourseCard'; // Corrected import path and name
import Courses from './pages/courses';




function App() {
  return (
    <>
      <Router>
       

        <Routes>
          <Route path="/" element={<FormPage />} /> {/* Default route */}
          <Route path="/course"element={<Courses/> } />{}
        </Routes>
      </Router>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
