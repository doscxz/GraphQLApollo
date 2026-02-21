export interface PreviewTodo {
  id: number;
  title: string;
  completed: boolean;
  description: string;
  userId: number;
}

export interface UserWithTodos {
  id: number;
  name: string;
  todos: number[];
}

export interface ResponsePreviewTodo {
  previewTodos: PreviewTodo[];
  userWithTodo: UserWithTodos[];
}
