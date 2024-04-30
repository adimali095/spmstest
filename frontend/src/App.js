import './App.css';
import Navbar from "./Navbar"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
