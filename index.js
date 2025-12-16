const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.urlencoded({extended: true}));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
        return res.send(`Invalid input. Please enter positive numbers.`);
    }

    const bmi = weight / (height * height);
    let category = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        className = 'underweight';
    } else if (bmi < 24.9) {
        category = 'Normal weight';
        className = 'normal';
    } else if (bmi < 29.9) {
        category = ('Overweight');
        className = 'overweight';
    } else{
        category = 'Obese';
        className = 'obese'
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <h1>BMI Result</h1>
            <div class="result-box">
                <p>Your BMI is <strong>${bmi.toFixed(2)}</strong></p>
                <p class="${className}">Category: <strong>${category}</strong></p>
                <a href="/" class="back-button">Go back</a>
            </div>
            
        </body>
        </html>
        `);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});