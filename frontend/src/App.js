import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import MentorDashboard from './pages/MentorDashboard';
import ViewStudentInfo from './pages/ViewStudentInfo';
import VerifyCertificate from './VerifyCertificate';
import Layout from './Layout';
import LoginSelection from './components/LoginSelection';
import StudentLoginForm from './components/StudentLoginForm';
import MentorLoginForm from './components/MentorLoginForm';
import ParentLoginForm from './components/ParentLoginForm';
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import MentorDashboardLayout from './pages/MentorDashboardLayout';
import StudentDashboardLayout from './pages/StudentDashboardLayout';
import CertificateSubmitForm from './components/CertificateSubmitForm';
import StudentInfo from './pages/StudentInfo';
import ProjectSubmitForm from './components/ProjectSubmitForm';
import ViewCertificate from './components/ViewCertificate';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route path='/' element={<Home />} >
            <Route index element={<LoginSelection/>}/>
            <Route path="studentLogin" element={<StudentLoginForm/>}/>
            <Route path="mentorLogin" element={<MentorLoginForm/>}/>
            <Route path="parentLogin" element={<ParentLoginForm/>}/>
            <Route path='about' element={<About/>}/>
            <Route path='contactUs' element={<ContactUs/>}/>
          </Route>
          <Route path="mentorDashboard" element={<MentorDashboardLayout />}>
            <Route index element={<MentorDashboard/>}/>
            <Route path="studentInfo" element={<ViewStudentInfo />} />
            <Route path="studentInfo/viewCertificate/:certificateId" element={<ViewCertificate />} />
            <Route path="verifyCertificate/:certificateId" element={<VerifyCertificate />} />
          </Route>
          <Route path='studentDashboard' element={<StudentDashboardLayout/>}>
            <Route index element={<StudentInfo/>}/>
            <Route path='uploadCertificate' element={<CertificateSubmitForm/>}></Route>
            <Route path='uploadProjectData' element={<ProjectSubmitForm/>}></Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
