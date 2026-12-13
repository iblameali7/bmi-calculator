# BMI Calculator with Routing in Node.js

**Name:** Alinur Baidulla
**Group:** SE-2510

## Objective

A BMI calculator web service built with Node.js and Express. The user enters weight (kg) and height (cm), and the server returns the BMI value and its category.

## Steps

### 1. Install Node.js and check versions
Installed Node.js (LTS) and verified it with `node -v` and `npm -v`.

![Versions](screenshots/01-versions.png)

### 2. Initialize the project
Created the project folder and ran `npm init -y`, which generated `package.json`.

![npm init](screenshots/02-npm-init.png)

### 3. Install Express
Ran `npm install express`.

![Express install](screenshots/03-express.png)

### 4. Create the Express server
`index.js` creates the app, enables `express.urlencoded` so form data is available in `req.body`, serves static files from `public`, and listens on port 3000.

![index.js](screenshots/04-code-index.png)

### 5. Routes and validation
- `GET /` renders the HTML form.
- `POST /calculate-bmi` reads weight and height, checks they are finite numbers greater than 0, calculates `BMI = weight / height²` (height converted from cm to m) and determines the category:
  Underweight (< 18.5), Normal weight (< 25), Overweight (< 30), Obese (>= 30).

![Server running](screenshots/06-server-running.png)

### 6. Styling
`public/style.css` styles the form and gives each category its own colour. The layout is responsive.

![style.css](screenshots/05-code-css.png)

### 7. Results

Empty form:
![Form](screenshots/07-form.png)

Underweight:
![Underweight](screenshots/08-underweight.png)

Normal weight:
![Normal](screenshots/09-normal.png)

Overweight:
![Overweight](screenshots/10-overweight.png)

Obese:
![Obese](screenshots/11-obese.png)

Invalid input:
![Error](screenshots/12-error.png)

Mobile view:
![Mobile](screenshots/13-mobile.png)

### 8. GitHub repository
![GitHub](screenshots/14-github.png)

## How to run

```
npm install
node index.js
```
Open http://localhost:3000

## Summary

Built a BMI calculator with Node.js and Express.

Had a quick Windows setup hiccup at the start: added Node to PATH and changed the PowerShell execution policy for my user so npm would run.

Set up an Express server on port 3000 (express.urlencoded for form data) with GET / for the form and POST /calculate-bmi for validation and calculation. Form inputs come in as strings and Number('') is 0, so I checked for finite numbers greater than 0.

Moved styles to public/style.css, added category colors, and made it responsive. Pushed to GitHub—ran git pull first to merge an existing remote commit and excluded node_modules via .gitignore.