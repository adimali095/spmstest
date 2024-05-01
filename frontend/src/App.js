import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import MentorDashboard from './pages/MentorDashboard';
import StudentDashboard from './pages/StudentInfo';
import VerifyCertificate from './VerifyCertificate';
import Layout from './Layout';
import LoginSelection from './components/LoginSelection';
import StudentLoginForm from './components/StudentLoginForm';
import MentorLoginForm from './components/MentorLoginForm';
import ParentLoginForm from './components/ParentLoginForm';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home />} >
            <Route path="/" element={<LoginSelection/>}/>
            <Route path="/studentLogin" element={<StudentLoginForm/>}/>
            <Route path="/mentorLogin" element={<MentorLoginForm/>}/>
            <Route path="/parentLogin" element={<ParentLoginForm/>}/>
          </Route>
          <Route path="/mentorDashboard" element={<MentorDashboard />} />
          <Route path="/mentorDashboard/studentInfo" element={<StudentDashboard />} />
          <Route path="/mentorDashboard/verifyCertificate/:certificateId" element={<VerifyCertificate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
