import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header style={{background:'#111827', color:'#fff', padding:'2px 0'}}>
      <div 
        className="container" 
        style={{
          display:'flex',
          alignItems:'center',
          justifyContent:'space-between'
        }}
      >
        {/* Logo + Brand */}
        <Link 
          to="/" 
          style={{
            display:'flex',
            alignItems:'center',
            gap: '10px',
            textDecoration:'none',
            color:'#fff'
          }}
        >
          <img 
            src="/logo.png" 
            alt="Logo"
            style={{height:40, width:40, objectFit:'contain'}}
          />
          <span style={{fontWeight:700, fontSize:20}}>
            ToolsSite
          </span>
        </Link>

        {/* Navigation */}
        <nav>
          <Link to="/tools" style={{marginRight:12, color:'#fff'}}>Tools</Link>
          {/* <Link to="/blog" style={{color:'#fff'}}>Blog</Link> */}
        </nav>
      </div>
    </header>
  )
}
