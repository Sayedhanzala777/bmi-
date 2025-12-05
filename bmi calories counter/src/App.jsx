import React from 'react'
import BmiCalculator from './BmiCalculator'
import CalorieCounter from './CalorieCounter'

const App = () => {
  return (
    <div className="container">
      <h1>Smart BMI & Calorie Counter</h1>
      <div className="grid">
        <BmiCalculator />
        <CalorieCounter />
      </div>
    </div>
  )
}

export default App
