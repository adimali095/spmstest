import './App.css';
import Navbar from "./Navbar"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import MentorDashboard from './MentorDashboard';
import StudentDashboard from './StudentInfo';
import Footer from './Footer';
import VerifyCertificate from './VerifyCertificate';
function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mentorDashboard" element={<MentorDashboard />} />
        <Route path="/mentorDashboard/studentInfo" element={<StudentDashboard />} />
        <Route path="/mentorDashboard/verifyCertificate/:certificateId" element={<VerifyCertificate />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
