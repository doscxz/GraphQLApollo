'use client';
import { COMMENT_TODO } from '@/apollo/request/query/todo/todo';
import { ResponseCommentTodo } from '@/apollo/request/query/todo/type';
import { useLazyQuery } from '@apollo/client/react';
import { BlockquoteContent, BlockquoteRoot, Box, Button, HStack, Input, Skeleton, VStack } from '@chakra-ui/react';
import { ChangeEvent, ChangeEventHandler, FC, useMemo, useState } from 'react';
import { InputBox } from './InputBox/InputBox';

interface Pops {
  todoId: string;
}

export const Chat: FC<Pops> = ({ todoId }) => {
  const [showChat, setShowChat] = useState<boolean>(false);
  const colorPalette = ['gray', 'red', 'green', 'blue', 'teal', 'pink'];

  const [getComments, { data, loading, error, refetch }] = useLazyQuery<ResponseCommentTodo>(COMMENT_TODO);
  const handleShow = () => {
    setShowChat((prev) => !prev);
    if (!showChat && !data) {
      getComments({ variables: { id: todoId } });
    }
  };
  const handleRefetch = () => {
    refetch({ variables: { id: todoId } });
  };

  const getRandomColor = useMemo(() => {
    return (index: number) => colorPalette[index % colorPalette.length];
  }, []);

  if (showChat && loading) {
    return (
      <Skeleton
        mt={20}
        w={'100%'}
        h={20}
      />
    );
  }

  return (
    <Box mt={20}>
      <Box display={!showChat ? 'flex' : 'none'}>
        <Box
          w={'100%'}
          display={'flex'}
          justifyContent={'center'}
        >
          <Button onClick={handleShow}>{'Показать сообщение'}</Button>
        </Box>
        <Box
          display={showChat ? 'flex' : 'none'}
          mt={12}
        ></Box>
      </Box>
      <Box display={data ? 'block' : 'none'}>
        <InputBox
          todoId={todoId}
          comments={data?.commentTodo.comments}
          handleRefetchTodo={handleRefetch}
        />
        <Box
          display={'flex'}
          flexDirection={'column'}
          gap={5}
          mt={12}
        >
          {data?.commentTodo.comments.map((comment, index) => (
            <BlockquoteRoot
              colorPalette={getRandomColor(index)}
              key={comment.id}
            >
              <BlockquoteContent cite="Uzumaki Naruto">{comment.content}</BlockquoteContent>
            </BlockquoteRoot>
          ))}
        </Box>
      </Box>
    </Box>
  );
};
