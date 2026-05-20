# test-repo-3

Test repository for code scanning bug bash.

## Contents

| Language   | Directory        | Description              |
|-----------|-----------------|--------------------------|
| C#        | csharp-console/ | Console application      |
| C#        | csharp-webapp/  | ASP.NET Core web app     |
| Python    | python-app/     | Flask web application    |
| Node.js   | node-app/       | Express.js application   |
| Java      | java-app/       | Java application         |
| Go        | go-app/         | Go HTTP server           |
| TypeScript| typescript-app/ | TypeScript Express app   |
| Ruby      | ruby-app/       | Sinatra web application  |
| Rust      | rust-app/       | Rust application         |
| C++       | cpp-app/        | C++ application          |

## CI/CD Pipelines

- **build.yml** - Builds all applications
- **codeql-analysis.yml** - CodeQL security scanning for all supported languages
- **lint.yml** - Linting and static analysis

## Purpose

This repository contains intentionally vulnerable code samples for testing code scanning tools (CodeQL, GHAS, etc.) during bug bash sessions.

> **Warning**: This code contains intentional security vulnerabilities and should never be used in production.
