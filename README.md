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

## Summary

In this assignment I built a BMI calculator with Node.js and Express. First, I installed Node.js and fixed two setup problems: Windows could not find `node` because its folder was not in PATH, and PowerShell blocked `npm` because script execution was disabled. I solved both by adding the folder to PATH and changing the execution policy for my user.

Then I created the Express server on port 3000 and enabled `express.urlencoded` to read form data from `req.body`. I made two routes: `GET /` shows the form, and `POST /calculate-bmi` validates the input (the values must be finite numbers greater than 0), calculates the BMI and returns the category. I learned that form values arrive as strings, and that `Number('')` returns `0`, so the check `> 0` is needed.

After that I moved the styles into `public/style.css`, added colors for each category and made the page responsive. Finally, I uploaded the project to GitHub. My first push was rejected because the remote repository already had a commit, so I merged it with `git pull`. I also removed `node_modules` from the repository using `.gitignore`.