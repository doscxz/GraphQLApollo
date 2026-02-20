import { PreviewTodo } from '@/apollo/request/query/todo/todo';
import {
  Badge,
  Box,
  Button,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardRoot,
  Heading,
  Skeleton,
} from '@chakra-ui/react';
import { FC } from 'react';

interface Props {
  todo: PreviewTodo;
}

export const TodoItem: FC<Props> = ({ todo }) => {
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
        <Badge>Автор</Badge>
        <Skeleton
          w={20}
          h={5}
        />
        <Skeleton height="5" />
        <Box>
          <Button variant="outline">View</Button>
          <Button>Join</Button>
        </Box>
      </CardFooter>
    </CardRoot>
  );
};
