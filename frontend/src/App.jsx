import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import BlogDetails from './pages/BlogDetails'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AddBlog from './pages/AddBlog'
import EmailVerify from './pages/EmailVerify'
import { ToastContainer } from 'react-toastify'
import EditBlog from './pages/EditBlog'
import Dashboard from './pages/DashBoard'



const App = () => {
  return (
    <div>
      <BrowserRouter>
        <ToastContainer theme='colored' />
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/user/verify/:token' element={<EmailVerify />} />
          <Route path='/blog/:id' element={<BlogDetails />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/add-blog' element={<AddBlog />} />
          <Route path="/edit-blog/:id" element={<EditBlog />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
