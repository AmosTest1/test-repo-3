const express = require('express');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

// Command injection
app.get('/exec', (req, res) => {
    const cmd = req.query.cmd;
    exec(cmd, (error, stdout, stderr) => {
        res.send(stdout || stderr);
    });
});

// Path traversal
app.get('/file', (req, res) => {
    const fileName = req.query.name;
    const filePath = path.join(__dirname, 'files', fileName);
    res.sendFile(filePath);
});

// XSS
app.get('/greet', (req, res) => {
    const name = req.query.name;
    res.send('<html><body><h1>Hello ' + name + '</h1></body></html>');
});

// Eval injection
app.post('/calc', (req, res) => {
    const expression = req.body.expr;
    const result = eval(expression);
    res.json({ result });
});

// Hardcoded credentials
const config = {
    dbHost: 'production-db.example.com',
    dbUser: 'root',
    dbPassword: 'admin123!@#',
    apiSecret: 'EXAMPLE_GITHUB_TOKEN_NOT_REAL_12345678',
    jwtSecret: 'my-super-secret-jwt-key-do-not-share'
};

app.listen(3000, () => console.log('Server running on port 3000'));

