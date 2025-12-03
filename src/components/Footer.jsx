import React from 'react'
export default function Footer(){
  return (
    <footer style={{borderTop:'1px solid #e5e7eb', marginTop:40}}>
      <div className="container" style={{padding:'20px 0', color:'#6b7280'}}>
        © {new Date().getFullYear()} ToolsSite — Free calculators & wishes. <a href="/privacy-policy">Privacy</a>
      </div>
    </footer>
  )
}