export interface ITodo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

class Todo implements ITodo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  
  constructor(id: string, text: string, completed: boolean, createdAt: string) {
    this.id = '1';
    this.text = text;
    this.completed = completed;
    this.createdAt = createdAt;
  }

  complete() {
    this.completed = true;
  }
}

class Todos {
  private todos: Todo[] = [];

  constructor(todos: Todo[]) {
    this.todos = todos;
  }
  
  async getTodos() {
    return this.todos;
  }

  async getTodo(id: string) {
    return this.todos.find((todo) => todo.id === id);
  }
  
  async addTodo(text: string) {
    const newTodo = new Todo(crypto.randomUUID(), text, false, new Date().toISOString());
    this.todos.push(newTodo);
    return newTodo;
  }

  async searchTodos(search: string) {
    return this.todos.filter((todo) => todo.text.toLowerCase().includes(search.toLowerCase()));
  }
}

export const todosData = [
  new Todo(crypto.randomUUID(), "Load the todos from the API", true, new Date().toISOString()),
  new Todo(crypto.randomUUID(), "Add the functionality to complete a todo", false, new Date().toISOString()),
  new Todo(crypto.randomUUID(), "Add the ability to search for a todo", false, new Date().toISOString()),
  new Todo(crypto.randomUUID(), "Enable the user to create a new todo", false, new Date().toISOString())
];

export const todos = new Todos(todosData);