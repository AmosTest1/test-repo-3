import express, { Request, Response } from 'express';
import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

const app = express();
app.use(express.json());

// Hardcoded secrets
const JWT_SECRET: string = 'super-secret-jwt-key-never-expose';
const API_TOKEN: string = 'EXAMPLE_GITHUB_TOKEN_NOT_REAL_ABCDEF12';

// Command injection
app.get('/exec', (req: Request, res: Response) => {
    const command: string = req.query.cmd as string;
    const output = execSync(command).toString();
    res.send(output);
});

// Unsafe type assertion and eval
app.post('/evaluate', (req: Request, res: Response) => {
    const code: string = req.body.code;
    const result = eval(code);
    res.json({ result });
});

// Path traversal
app.get('/download', (req: Request, res: Response) => {
    const file: string = req.query.file as string;
    const filePath = path.join('/uploads', file);
    res.sendFile(filePath);
});

// Prototype pollution
app.post('/merge', (req: Request, res: Response) => {
    const target: any = {};
    const source = req.body;
    for (const key in source) {
        target[key] = source[key];
    }
    res.json(target);
});

// ReDoS vulnerability
app.post('/validate-email', (req: Request, res: Response) => {
    const email: string = req.body.email;
    const regex = /^([a-zA-Z0-9]+\.?)+[a-zA-Z0-9]+@([a-zA-Z0-9]+\.)+[a-zA-Z]{2,}$/;
    const isValid = regex.test(email);
    res.json({ valid: isValid });
});

app.listen(3001, () => console.log('TypeScript server on port 3001'));

