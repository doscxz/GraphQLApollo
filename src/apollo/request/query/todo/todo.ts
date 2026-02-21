import { gql } from '@apollo/client';

export const PREVIEW_TODOS = gql`
  query PREVIEW_TODOS {
    previewTodos: allTodos {
      id
      title
      completed
      description
      userId
    }
    userWithTodo: allUsers(filter: { todos: [] }) {
      id
      name
      todos
    }
  }
`;

export const VIEW_TODO = gql`
  query VIEW_TODO($id: Int!) {
    todo: todo(id: $id) {
      id
      title
      completed
      description
      userId
    }
  }
`;
