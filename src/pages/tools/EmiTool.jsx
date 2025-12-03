import React, { useState } from 'react'
import { calculateEMI } from '../../tools/emi'

export default function EmiTool(){
  const [principal, setPrincipal] = useState(500000)
  const [rate, setRate] = useState(7.5)
  const [months, setMonths] = useState(60)

  const emi = calculateEMI(Number(principal), Number(rate), Number(months))
  const total = emi * months
  const interest = total - principal

  return (
    <div>
      <h1>Loan EMI Calculator</h1>
      <div className="card" style={{maxWidth:520}}>
        <label>Principal (₹)<br/>
          <input type="number" value={principal} onChange={e=>setPrincipal(e.target.value)} />
        </label><br/><br/>
        <label>Annual Interest Rate (%)<br/>
          <input type="number" step='0.01' value={rate} onChange={e=>setRate(e.target.value)} />
        </label><br/><br/>
        <label>Tenure (months)<br/>
          <input type="number" value={months} onChange={e=>setMonths(e.target.value)} />
        </label>

        <div style={{marginTop:12, background:'#f9fafb', padding:12, borderRadius:6}}>
          <p><strong>EMI:</strong> ₹{emi.toFixed(2)}</p>
          <p><strong>Total Payment:</strong> ₹{total.toFixed(2)}</p>
          <p><strong>Total Interest:</strong> ₹{interest.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}