import { PreviewTodo, UserWithTodos } from '@/apollo/request/query/todo/type';
import { Badge, Box, Button, CardBody, CardDescription, CardFooter, CardRoot, Heading } from '@chakra-ui/react';
import { FC } from 'react';

interface Props {
  todo: PreviewTodo;
  auhtorTodo?: UserWithTodos;
}

export const TodoItem: FC<Props> = ({ todo, auhtorTodo }) => {
  const { title, description } = todo;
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
          <Button variant="outline">View</Button>
        </Box>
      </CardFooter>
    </CardRoot>
  );
};
