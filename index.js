const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function page(body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    ${body}
  </main>
</body>
</html>`;
}

const form = `
  <form method="POST" action="/calculate-bmi">
    <input type="number" name="weight" placeholder="Weight (kg)" step="any">
    <input type="number" name="height" placeholder="Height (cm)" step="any">
    <button type="submit">Calculate</button>
  </form>`;

function getCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', cssClass: 'underweight' };
  if (bmi < 25) return { label: 'Normal weight', cssClass: 'normal' };
  if (bmi < 30) return { label: 'Overweight', cssClass: 'overweight' };
  return { label: 'Obese', cssClass: 'obese' };
  
}

app.get('/', (req, res) => {
  res.send(page(form));
});

app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const heightCm = Number(req.body.height);

  if (!Number.isFinite(weight) || !Number.isFinite(heightCm) || weight <= 0 || heightCm <= 0) {
    return res.status(400).send(page(`
      <p class="message error">Please enter positive numbers for weight and height.</p>
      ${form}`));
      console.log(bmi);
  }

const heightM = heightCm / 100;
const bmi = Number((weight / (heightM ** 2)).toFixed(1));
const { label, cssClass } = getCategory(bmi);

  res.send(page(`
    <div class="result ${cssClass}">
      <p class="bmi">BMI: ${bmi.toFixed(1)}</p>
      <p>${label}</p>
    </div>
    ${form}`));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});