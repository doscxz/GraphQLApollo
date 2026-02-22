import { ViewTodo } from '@/apollo/request/query/todo/type';
import { AvatarFallback, AvatarImage, AvatarRoot, Heading, Text, VStack } from '@chakra-ui/react';
import { FC, Suspense } from 'react';
import { Chat } from './Chat/Chat';

interface Props {
  todo: ViewTodo;
}

export const CardInfo: FC<Props> = ({ todo }) => {
  const { title, description, comments } = todo;
  return (
    <>
      <AvatarRoot size={'md'}>
        <AvatarFallback name="Segun Adebayo" />
        <AvatarImage src="https://bit.ly/sage-adebayo" />
      </AvatarRoot>
      <VStack>
        <Heading mt={4}>{title}</Heading>
      </VStack>
      <Text mt={6}>{description}</Text>
      {comments && <Chat todoId={todo.id} />}
    </>
  );
};
