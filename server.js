const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;


app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

// Stop user input from being treated as HTML
function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to Home Page</h1>
        <a href="/user_reg">User Registration Form</a><br>
     
    `);
});

// Link 1: show the registration form
app.get('/user_reg', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'user_reg.html'));
});

// Link 2: opened directly, there is no data, so go to the form
app.get('/user_reg_submit', (req, res) => {
    res.redirect('/user_reg');
});

// Link 2: show the submitted details
app.post('/user_reg_submit', (req, res) => {
    const data = req.body || {};

    
    const hobbies = String(data.hobbies || '')
        .split(',')
        .map(hobby => hobby.trim())
        .filter(hobby => hobby !== '');

    const hobbyList = hobbies.length
        ? '<ul>' + hobbies.map(h => `<li>${escapeHtml(h)}</li>`).join('') + '</ul>'
        : 'None';

    const rows = [
        ['First Name', data.first_name],
        ['Middle Name', data.middle_name],
        ['Last Name', data.last_name],
        ['Gender', data.gender],
        ['Date of Birth', data.dob],
        ['Email', data.email],
        ['Password', '*'.repeat(String(data.password || '').length)],
        ['Security Question', data.security_question],
        ['Security Answer', data.security_answer]
    ];

    const details = rows
        .map(([label, value]) => `<p><b>${label}:</b> ${escapeHtml(value)}</p>`)
        .join('');

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Registration Details</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f2f2f2; padding: 30px; }
                .container { max-width: 600px; margin: auto; background: white; padding: 25px; border-radius: 10px; }
                p { padding: 10px; border-bottom: 1px solid #ddd; }
                a { text-decoration: none; color: blue; }
            </style>
        </head>
        <body>
            <div class="container">
                <h2>Registration Successful</h2>
                ${details}
                <p><b>Hobbies:</b></p>
                ${hobbyList}
                <a href="/user_reg">Go Back to Registration</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
