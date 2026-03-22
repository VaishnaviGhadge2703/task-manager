import { Component, OnInit } from '@angular/core';

interface Task{
  name: string;
  completed: boolean;
  priority: string;
}

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent implements OnInit {
 taskInput: string = '';
  priority: string = 'Medium';
  tasks: Task[] = [];
  editIndex: number | null = null;

  ngOnInit() {
    this.tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  }

  addTask() {
    if (this.taskInput.trim() === '') {
      alert('Enter task!');
      return;
    }

    if (this.editIndex !== null) {
      // update existing task
      this.tasks[this.editIndex].name = this.taskInput;
      this.tasks[this.editIndex].priority = this.priority;
      this.editIndex = null;
    } else {
      // add new task
      this.tasks.push({
        name: this.taskInput,
        completed: false,
        priority: this.priority
      });
    }

    this.saveTasks();
    this.taskInput = '';
    this.priority = 'Medium';
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
    this.saveTasks();
  }

  toggleComplete(index: number) {
    this.tasks[index].completed = !this.tasks[index].completed;
    this.saveTasks();
  }

  editTask(index: number) {
    this.taskInput = this.tasks[index].name;
    this.priority = this.tasks[index].priority;
    this.editIndex = index;
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
