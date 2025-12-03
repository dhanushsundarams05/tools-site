import React from 'react'
import { Link } from 'react-router-dom'
import posts from '../data/posts/index.json'

export default function Home(){
  return (
    <div>
      <h1 style={{fontSize:28}}>Free Online Calculators & Tools</h1>
      <p className="card" style={{marginTop:12}}>Discover simple, fast and useful tools built to save your time — from daily utilities to personal calculators.</p>

      <section style={{marginTop:20}}>
        <h2>Popular tools</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:12, marginTop:8}}>
          <Link to="/tools/emi" className="card">EMI Calculator</Link>
          <Link to="/tools/age-calculator" className="card">Age Calculator</Link>
          <Link to="/tools/height-converter" className="card">Height Converter</Link>
          <Link to="/tools/bmi-calculator" className="card">BMI Calculator</Link>
        </div>
      </section>

      {/* <section style={{marginTop:20}}>
        <h2>Latest posts</h2>
        <ul>
          {posts.slice(0,5).map(p=>(
            <li key={p.slug}><Link to={'/blog/'+p.slug}>{p.title}</Link></li>
          ))}
        </ul>
        <p><Link to="/blog">Read all posts</Link></p>
      </section> */}
    </div>
  )
}