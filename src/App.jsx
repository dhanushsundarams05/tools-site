import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Tools from './pages/Tools'
import ToolDetail from './pages/ToolDetail'
import Blog from './pages/Blog'
import Article from './pages/Article'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App(){
  return (
    <>
      <Header />
      <main className="container" style={{paddingTop:20, paddingBottom:40}}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/tools" element={<Tools/>} />
          <Route path="/tools/:slug" element={<ToolDetail/>} />
          <Route path="/blog" element={<Blog/>} />
          <Route path="/blog/:slug" element={<Article/>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}