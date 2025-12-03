import React, { useState } from 'react'

export default function BmiTool() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const validate = () => {
    const newErrors = {}

    if (!height) newErrors.height = "Height is required"
    if (!weight) newErrors.weight = "Weight is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const calculateBMI = () => {
    if (!validate()) return

    const h = parseFloat(height) / 100
    const w = parseFloat(weight)
    const bmi = w / (h * h)

    let category = ''
    if (bmi < 18.5) category = 'Underweight'
    else if (bmi < 24.9) category = 'Normal weight'
    else if (bmi < 29.9) category = 'Overweight'
    else category = 'Obesity'

    setResult({ bmi: bmi.toFixed(1), category })
  }

  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        background: '#f5f5f5'
      }}
    >
      <div style={{ width: '100%', maxWidth: 420 }}>
        <h1 style={{ textAlign: 'center', marginBottom: 20 }}>
          BMI Calculator
        </h1>

        <div
          style={{
            padding: 24,
            background: 'white',
            borderRadius: 8,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{ marginBottom: 16 }}>
            <label>
              Height (cm) <span style={{ color: 'red' }}>*</span>
              <br />
              <input
                type="number"
                value={height}
                onChange={e => {
                  setHeight(e.target.value)
                  setErrors({ ...errors, height: null })
                }}
                placeholder="Enter height in cm"
                style={{
                  width: '94%',
                  padding: 10,
                  borderRadius: 4,
                  border: errors.height
                    ? '1px solid red'
                    : '1px solid #ccc',
                  marginTop: 4
                }}
              />
            </label>
            {errors.height && (
              <p style={{ color: 'red', marginTop: 4, fontSize: 14 }}>
                {errors.height}
              </p>
            )}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label>
              Weight (kg) <span style={{ color: 'red' }}>*</span>
              <br />
              <input
                type="number"
                value={weight}
                onChange={e => {
                  setWeight(e.target.value)
                  setErrors({ ...errors, weight: null })
                }}
                placeholder="Enter weight in kg"
                style={{
                  width: '94%',
                  padding: 10,
                  borderRadius: 4,
                  border: errors.weight
                    ? '1px solid red'
                    : '1px solid #ccc',
                  marginTop: 4
                }}
              />
            </label>
            {errors.weight && (
              <p style={{ color: 'red', marginTop: 4, fontSize: 14 }}>
                {errors.weight}
              </p>
            )}
          </div>

          <button
            onClick={calculateBMI}
            style={{
              width: '100%',
              padding: 12,
              background: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
              fontSize: 16
            }}
          >
            Calculate
          </button>

          {result && (
            <div style={{ marginTop: 20, textAlign: 'center' }}>
              <p style={{ margin: 4 }}>
                <strong>BMI:</strong> {result.bmi}
              </p>
              <p style={{ margin: 4 }}>
                <strong>Category:</strong> {result.category}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
