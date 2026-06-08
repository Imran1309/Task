const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse URL-encoded bodies (form submissions)
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Render the index page with the form
app.get('/', (req, res) => {
    res.render('index', { title: 'User Input Form' });
});

// Handle form submission
app.post('/submit', (req, res) => {
    const { username, email, message } = req.body;
    // Render the result page with submitted data
    res.render('result', { 
        title: 'Submission Result', 
        username, 
        email, 
        message 
    });
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is running at http://localhost:${port}`);
    });
}

module.exports = app;

