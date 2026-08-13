import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

interface AiResponse {
  task: string;
  analysis: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  newTask = '';
  tasks: Task[] = [];

  aiTask = '';
  aiResult = '';
  aiLoading = false;

  private apiUrl = 'http://localhost:5122/api/tasks';
  private aiUrl = 'http://127.0.0.1:8000/analyze';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.http.get<Task[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.tasks = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading tasks:', error);
      }
    });
  }

  addTask() {
    const taskName = this.newTask.trim();

    if (!taskName) {
      return;
    }

    this.http.post<Task>(this.apiUrl, {
      name: taskName,
      completed: false
    }).subscribe({
      next: () => {
        this.newTask = '';
        this.loadTasks();
      },
      error: (error) => {
        console.error('Error adding task:', error);
      }
    });
  }

  deleteTask(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (error) => {
        console.error('Error deleting task:', error);
      }
    });
  }

  analyzeTask() {
    const task = this.aiTask.trim();

    if (!task) {
      return;
    }

    this.aiLoading = true;
    this.aiResult = '';

    this.http.post<AiResponse>(this.aiUrl, {
      task: task
    }).subscribe({
      next: (response) => {
        this.aiResult = response.analysis;
        this.aiLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('AI error:', error);
        this.aiResult = 'AI service error';
        this.aiLoading = false;
        this.cdr.detectChanges();
      }
    });
  }
}