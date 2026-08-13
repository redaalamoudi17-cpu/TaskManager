# Task Manager

A task management web application built with Angular using a Micro-Frontend architecture.

## Features

- Add new tasks
- Delete tasks
- Mark tasks as completed
- View task statistics
- AI-powered task analysis
- Task category and priority suggestions

## Technologies

- Angular
- TypeScript
- HTML / CSS
- Module Federation
- Micro-Frontend Architecture
- REST API
- FastAPI
- Semantic Kernel
- Ollama
- Docker
- Git & GitHub
- GitHub Actions (CI)

## Project Architecture

The system consists of three main applications:

1. **TaskManager** - Main Angular application
2. **TaskStats** - Angular Micro-Frontend for task statistics
3. **TaskAiService** - Python/FastAPI AI service for task analysis

## AI Integration

The application communicates with a separate AI microservice built with FastAPI and Semantic Kernel. Ollama is used to run the AI model locally.

The AI service analyzes tasks and suggests information such as:

- Category
- Priority

## Author

Reda Alamoudi