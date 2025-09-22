import { ITodo, todos } from '@/app/todos';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');
  
  let filteredTodos: ITodo[] = [];

  if (search) {
    filteredTodos = await todos.searchTodos(search); 
  } else {
    filteredTodos = await todos.getTodos();
  }
  
  return Response.json({ 
    todos: filteredTodos,
    total: filteredTodos.length 
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { text } = body;
    
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return Response.json(
        { error: 'Todo text is required and must be a non-empty string' },
        { status: 400 }
      );
    }
    
    const newTodo = await todos.addTodo(text);
    
    return Response.json({ 
      todo: newTodo,
      message: 'Todo created successfully' 
    }, { status: 201 });
    
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Failed to add todo' },
      { status: 400 }
    );
  }
} 