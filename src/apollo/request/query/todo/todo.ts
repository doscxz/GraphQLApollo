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
  query VIEW_TODO($id: ID!) {
    viewTodo: Todo(id: $id) {
      id
      title
      completed
      description
      userId
      comments
    }
  }
`;

export const COMMENT_TODO = gql`
  query COMMENT_TODO($id: ID!) {
    commentTodo: Todo(id: $id) {
      comments
    }
  }
`;

export const UPDATE_COMMENT_TODO = gql`
  mutation COMMENT_TODO($id: ID!, $comments: JSON!) {
    commentTodo: updateTodo(id: $id, comments: $comments) {
      comments
    }
  }
`;
