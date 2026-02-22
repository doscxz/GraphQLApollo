'use client';
import { UPDATE_COMMENT_TODO } from '@/apollo/request/query/todo/todo';
import { Comment } from '@/apollo/request/query/todo/type';
import { useMutation } from '@apollo/client/react';
import { Box, Button, Input } from '@chakra-ui/react';
import { FC, useCallback, useState } from 'react';

interface Props {
  todoId: string;
  handleRefetchTodo: Function;
  comments?: Comment[];
}

export const InputBox: FC<Props> = ({ todoId, handleRefetchTodo, comments = [] }) => {
  const [valueInput, setValueInput] = useState<string>('');
  const [addTodo, { data }] = useMutation(UPDATE_COMMENT_TODO);

  const changeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValueInput(e.target.value);
  };

  const handleSubmit = () => {
    if (!valueInput.trim()) {
      return;
    }
    const newComment = [...comments, { content: valueInput, id: crypto.randomUUID(), userID: crypto.randomUUID() }];
    addTodo({
      variables: {
        id: todoId,
        comments: newComment,
      },
    });
    handleRefetchTodo();
  };

  console.log(data);
  return (
    <Box
      display={'flex'}
      gap={8}
    >
      <Input
        onChange={changeInput}
        value={valueInput}
      />
      <Button onClick={() => handleSubmit()}>Send</Button>
    </Box>
  );
};
