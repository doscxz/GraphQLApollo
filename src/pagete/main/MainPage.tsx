import { PreviewTodo, UserWithTodos } from '@/apollo/request/query/todo/type';
import { TodoList } from '@/components/todoList/TodoList';
import { Container } from '@chakra-ui/react';
import { FC } from 'react';

interface Props {
  loadingPreviewTodos: boolean;
  previewTodos?: PreviewTodo[];
  errorPreviewTodos: boolean;
  previewUser?: UserWithTodos[];
}

const MainPage: FC<Props> = ({ previewTodos, previewUser }) => {
  if (!previewTodos || !previewUser) {
    return;
  }
  return (
    <Container>
      <TodoList
        previewUser={previewUser}
        previewTodos={previewTodos}
      ></TodoList>
    </Container>
  );
};

export default MainPage;
