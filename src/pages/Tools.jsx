import React from 'react'
import { Link } from 'react-router-dom'

const tools = [
  {slug:'emi', title:'EMI Calculator'},
  {slug:'age-calculator', title:'Age Calculator'},
  {slug:'height-converter', title:'Height Converter'},
  {slug:'bmi-calculator', title:'BMI Calculator'}
]

export default function Tools(){
  return (
    <div>
      <h1>All Tools</h1>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:12}}>
        {tools.map(t=>(
          <Link key={t.slug} to={'/tools/'+t.slug} className="card">{t.title}</Link>
        ))}
      </div>
    </div>
  )
}