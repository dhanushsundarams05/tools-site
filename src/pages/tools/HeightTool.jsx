import React, { useState } from 'react'

export default function HeightConverter() {
  const [mode, setMode] = useState('cmToFeet')
  const [cm, setCm] = useState('')
  const [feet, setFeet] = useState('')
  const [inches, setInches] = useState('')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const validate = () => {
    const newErrors = {}

    if (mode === 'cmToFeet') {
      if (!cm) newErrors.cm = "CM is required"
    } else {
      if (!feet) newErrors.feet = "Feet is required"
      if (!inches) newErrors.inches = "Inches is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const convert = () => {
    if (!validate()) return

    if (mode === 'cmToFeet') {
      const totalInches = parseFloat(cm) / 2.54
      const ft = Math.floor(totalInches / 12)
      const inch = (totalInches % 12).toFixed(1)

      setResult({ feet: ft, inches: inch })
    } 
    else {
      const totalInches = parseFloat(feet) * 12 + parseFloat(inches)
      const cmValue = (totalInches * 2.54).toFixed(2)

      setResult({ cm: cmValue })
    }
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
      <div style={{ width: '100%', maxWidth: 420, margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: 20 }}>
          Height Converter
        </h1>

        <div
          style={{
            padding: 24,
            background: 'white',
            borderRadius: 8,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{ display: 'flex', marginBottom: 20 }}>
            <button
              onClick={() => {
                setMode('cmToFeet')
                setErrors({})
                setResult(null)
              }}
              style={{
                flex: 1,
                padding: 10,
                border: 'none',
                background: mode === 'cmToFeet' ? '#007bff' : '#e4e4e4',
                color: mode === 'cmToFeet' ? 'white' : 'black',
                borderRadius: '6px 0 0 6px',
                cursor: 'pointer'
              }}
            >
              CM → Feet/Inches
            </button>

            <button
              onClick={() => {
                setMode('feetToCm')
                setErrors({})
                setResult(null)
              }}
              style={{
                flex: 1,
                padding: 10,
                border: 'none',
                background: mode === 'feetToCm' ? '#007bff' : '#e4e4e4',
                color: mode === 'feetToCm' ? 'white' : 'black',
                borderRadius: '0 6px 6px 0',
                cursor: 'pointer'
              }}
            >
              Feet/Inches → CM
            </button>
          </div>

          {mode === 'cmToFeet' && (
            <div style={{ marginBottom: 16 }}>
              <label>
                Centimeters <span style={{ color: 'red' }}>*</span>
                <input
                  type="number"
                  value={cm}
                  onChange={e => {
                    setCm(e.target.value)
                    setErrors({ ...errors, cm: null })
                  }}
                  placeholder="Enter height in cm"
                  style={{
                    width: '94%',
                    padding: 10,
                    borderRadius: 4,
                    border: errors.cm ? '1px solid red' : '1px solid #ccc',
                    marginTop: 4
                  }}
                />
              </label>
              {errors.cm && (
                <p style={{ color: 'red', fontSize: 14 }}>{errors.cm}</p>
              )}
            </div>
          )}

          {mode === 'feetToCm' && (
            <>
              <div style={{ marginBottom: 16 }}>
                <label>
                  Feet <span style={{ color: 'red' }}>*</span>
                  <input
                    type="number"
                    value={feet}
                    onChange={e => {
                      setFeet(e.target.value)
                      setErrors({ ...errors, feet: null })
                    }}
                    placeholder="Feet"
                    style={{
                      width: '94%',
                      padding: 10,
                      borderRadius: 4,
                      border: errors.feet ? '1px solid red' : '1px solid #ccc',
                      marginTop: 4
                    }}
                  />
                </label>
                {errors.feet && (
                  <p style={{ color: 'red', fontSize: 14 }}>{errors.feet}</p>
                )}
              </div>

              <div style={{ marginBottom: 16 }}>
                <label>
                  Inches <span style={{ color: 'red' }}>*</span>
                  <input
                    type="number"
                    value={inches}
                    onChange={e => {
                      setInches(e.target.value)
                      setErrors({ ...errors, inches: null })
                    }}
                    placeholder="Inches"
                    style={{
                      width: '94%',
                      padding: 10,
                      borderRadius: 4,
                      border: errors.inches ? '1px solid red' : '1px solid #ccc',
                      marginTop: 4
                    }}
                  />
                </label>
                {errors.inches && (
                  <p style={{ color: 'red', fontSize: 14 }}>{errors.inches}</p>
                )}
              </div>
            </>
          )}

          <button
            onClick={convert}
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
            Convert
          </button>

          {result && (
            <div style={{ marginTop: 20, textAlign: 'center' }}>
              {mode === 'cmToFeet' ? (
                <>
                  <p><strong>Feet:</strong> {result.feet}</p>
                  <p><strong>Inches:</strong> {result.inches}</p>
                </>
              ) : (
                <p><strong>Centimeters:</strong> {result.cm} cm</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
