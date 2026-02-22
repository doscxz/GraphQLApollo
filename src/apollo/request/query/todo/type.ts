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

export interface Comment {
  id: string;
  content: string;
  userId: string;
}

export interface ViewTodo {
  id: string;
  title: string;
  completed: boolean;
  description: string;
  userId: string;
  comments?: Comment[];
}
export interface ResponseViewTodo {
  viewTodo: ViewTodo;
}

export interface ResponseCommentTodo {
  commentTodo: {
    comments: Comment[];
  };
}
