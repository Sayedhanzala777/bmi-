import React, { useState } from 'react'

const BmiCalculator = () => {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [bmi, setBmi] = useState('')
  const [status, setStatus] = useState('')

  const calculateBMI = () => {
    if (!weight || !height) return

    const h = height / 100
    const result = (weight / (h * h)).toFixed(1)
    setBmi(result)

    if (result < 18.5) setStatus('Underweight')
    else if (result < 24.9) setStatus('Normal')
    else if (result < 29.9) setStatus('Overweight')
    else setStatus('Obese')
  }

  return (
    <div className="card">
      <h2>BMI Calculator</h2>
      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <button onClick={calculateBMI}>Calculate BMI</button>

      {bmi && (
        <p>
          Your BMI: <strong>{bmi}</strong> ({status})
        </p>
      )}
    </div>
  )
}

export default BmiCalculator
