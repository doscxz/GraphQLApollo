import { PreviewTodo } from '@/apollo/request/query/todo/todo';
import { TodoList } from '@/components/todoList/TodoList';
import { Box, Container, HStack } from '@chakra-ui/react';
import { FC } from 'react';

interface Props {
  loadingPreviewTodos: boolean;
  previewTodos?: PreviewTodo[];
  errorPreviewTodos: boolean;
}

const MainPage: FC<Props> = ({ previewTodos }) => {
  if (!previewTodos) {
    return;
  }
  return (
    <Container>
      <TodoList previewTodos={previewTodos}></TodoList>
    </Container>
  );
};

export default MainPage;
