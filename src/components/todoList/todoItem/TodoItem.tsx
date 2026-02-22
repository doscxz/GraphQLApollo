'use client';
import { PreviewTodo, UserWithTodos } from '@/apollo/request/query/todo/type';
import { Badge, Box, Button, CardBody, CardDescription, CardFooter, CardRoot, Heading } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { FC } from 'react';

interface Props {
  todo: PreviewTodo;
  auhtorTodo?: UserWithTodos;
}

export const TodoItem: FC<Props> = ({ todo, auhtorTodo }) => {
  const { title, description } = todo;
  const router = useRouter();
  const handleView = () => {
    router.push(`/${todo.id}`);
  };

  return (
    <CardRoot
      w={'50%'}
      m="0 auto"
    >
      <CardBody>
        <Heading mb="2">{title}</Heading>
        <CardDescription>{description}</CardDescription>
      </CardBody>
      <CardFooter justifyContent={'space-between'}>
        {auhtorTodo && <Badge>{auhtorTodo.name}</Badge>}

        <Box>
          <Button
            variant="outline"
            onClick={handleView}
          >
            View
          </Button>
        </Box>
      </CardFooter>
    </CardRoot>
  );
};
