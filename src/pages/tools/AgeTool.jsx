import React, { useState } from 'react'
import { calculateAge } from '../../tools/age'

export default function AgeTool(){
  const [dob, setDob] = useState('')
  const [result, setResult] = useState(null)

  const handle = ()=> {
    if(!dob) return
    const r = calculateAge(dob)
    setResult(r)
  }

  return (
    <div>
      <h1>Age Calculator</h1>
      <div className="card" style={{maxWidth:420}}>
        <label>Date of birth<br/>
          <input type="date" value={dob} onChange={e=>setDob(e.target.value)} />
        </label>
        <div style={{marginTop:12}}>
          <button onClick={handle}>Calculate</button>
        </div>
        {result && (
          <div style={{marginTop:12}}>
            <p><strong>Age:</strong> {result.years} years, {result.months} months, {result.days} days</p>
          </div>
        )}
      </div>
    </div>
  )
}