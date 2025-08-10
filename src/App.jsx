import Header from './components/Header'
import Footer from './components/Footer'
import Detail from './pages/Detail'
import Login from './pages/Login'
import Register from './pages/Register'
import Courses from './pages/Courses'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";


function App() {
  return (
   <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/courses" element={<Courses/>} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App
