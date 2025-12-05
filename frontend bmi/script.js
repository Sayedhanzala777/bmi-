// 🧮 BMI CALCULATOR
function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const result = document.getElementById("bmi-result");
  const bar = document.getElementById("bmi-progress");
  const tip = document.getElementById("bmi-tip");

  if (!weight || !height) {
    result.innerHTML = "⚠️ Please enter valid values.";
    return;
  }

  const h = height / 100;
  const bmi = (weight / (h * h)).toFixed(1);
  let status, color, message;

  if (bmi < 18.5) {
    status = "Underweight";
    color = "#74b9ff";
    message = "Eat more nutritious meals & add healthy fats.";
  } else if (bmi < 24.9) {
    status = "Normal";
    color = "#55efc4";
    message = "Perfect! Maintain your balance of diet & workouts.";
  } else if (bmi < 29.9) {
    status = "Overweight";
    color = "#fdcb6e";
    message = "Try more cardio and avoid excess sugar.";
  } else {
    status = "Obese";
    color = "#ff7675";
    message = "Consult a dietician and start light exercises daily.";
  }

  result.innerHTML = `Your BMI is <strong>${bmi}</strong> (${status})`;
  bar.style.width = `${Math.min((bmi / 40) * 100, 100)}%`;
  bar.style.backgroundColor = color;
  tip.textContent = message;

  // Save Data
  localStorage.setItem("bmiData", JSON.stringify({ weight, height, bmi, status }));
}

// 🔥 CALORIE COUNTER
function calculateCalories() {
  const age = parseInt(document.getElementById("age").value);
  const weight = parseFloat(document.getElementById("weight-cal").value);
  const height = parseFloat(document.getElementById("height-cal").value);
  const activity = parseFloat(document.getElementById("activity").value);
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const result = document.getElementById("calorie-result");

  if (!age || !weight || !height) {
    result.innerHTML = "⚠️ Please fill all fields.";
    return;
  }

  let bmr;
  if (gender === "male") {
    bmr = 88.36 + (13.4 * weight) + (4.8 * height) - (5.7 * age);
  } else {
    bmr = 447.6 + (9.2 * weight) + (3.1 * height) - (4.3 * age);
  }

  const totalCalories = (bmr * activity).toFixed(0);
  result.innerHTML = `Your daily calorie need: <strong>${totalCalories}</strong> kcal 🔥`;

  // Save Data
  localStorage.setItem("calorieData", JSON.stringify({ age, weight, height, totalCalories }));
}

// 🧠 Load Previous Data
window.onload = function() {
  const year = new Date().getFullYear();
  document.getElementById("year").textContent = year;

  const savedBMI = JSON.parse(localStorage.getItem("bmiData"));
  const savedCal = JSON.parse(localStorage.getItem("calorieData"));

  if (savedBMI) {
    document.getElementById("bmi-result").innerHTML =
      `Last BMI: <strong>${savedBMI.bmi}</strong> (${savedBMI.status})`;
  }

  if (savedCal) {
    document.getElementById("calorie-result").innerHTML =
      `Last calorie need: <strong>${savedCal.totalCalories}</strong> kcal`;
  }
};


  