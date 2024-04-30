import './App.css';
import Navbar from "./Navbar"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import MentorDashboard from './MentorDashboard';
import StudentDashboard from './StudentInfo';
function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mentor-dashboard" element={<MentorDashboard />} />
        <Route path="/mentor-dashboard/studentInfo" element={<StudentDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
