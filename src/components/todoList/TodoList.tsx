import { FC } from 'react';
import { TodoItem } from './todoItem/TodoItem';
import { Stack } from '@chakra-ui/react';
import { PreviewTodo, UserWithTodos } from '@/apollo/request/query/todo/type';

interface Props {
  previewTodos: PreviewTodo[];
  previewUser: UserWithTodos[];
}

export const TodoList: FC<Props> = ({ previewTodos, previewUser }) => {
  return (
    <Stack gap={4}>
      {previewTodos.map((todo) => {
        const auhtorTodo = previewUser.find((user) => Number(user.id) === todo.userId);
        return (
          <TodoItem
            key={todo.id}
            todo={todo}
            auhtorTodo={auhtorTodo}
          />
        );
      })}
    </Stack>
  );
};
