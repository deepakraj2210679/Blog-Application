import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { PostList } from './pages/PostList.jsx'
import './App.css'
import { PostDetials } from './pages/PostDetials.jsx'
import { CategoryPost } from './pages/categoryPosts.jsx'
import { CreateBlog } from './pages/createBlog.jsx'
import { Contact } from './pages/contactPage.jsx'
import { About } from './pages/aboutPage.jsx'

function App() {
   return (
    
  <Routes>
    <Route index path='/' element={<PostList/>} />
    <Route path='/posts/:id' element={<PostDetials/>} />
    <Route path='/posts/category/:id' element={<CategoryPost/>} />
    <Route path='/createBlog' element={<CreateBlog/>} />
    <Route path='/contact' element={<Contact/>} />
    <Route path='/about' element={<About/>} />
  </Routes>
  )
}

export default App
