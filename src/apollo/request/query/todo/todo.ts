import { gql } from '@apollo/client';

export interface PreviewTodo {
  id: number;
  title: string;
  completed: boolean;
  description: string;
}
export interface ResponsePreviewTodo {
  previewTodos: PreviewTodo[];
}
export const PREVIEW_TODOS = gql`
  query PREVIEW_TODOS {
    previewTodos: allTodos {
      id
      title
      completed
      description
    }
  }
`;
