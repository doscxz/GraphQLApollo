import { FC } from 'react';
import { TodoItem } from './todoItem/TodoItem';
import { PreviewTodo } from '@/apollo/request/query/todo/todo';
import { Stack } from '@chakra-ui/react';

interface Props {
  previewTodos: PreviewTodo[];
}

export const TodoList: FC<Props> = ({ previewTodos }) => {
  return (
    <Stack gap={4}>
      {previewTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
        />
      ))}
    </Stack>
  );
};
