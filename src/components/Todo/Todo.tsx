import { ViewTodo } from '@/apollo/request/query/todo/type';
import { Container, Link } from '@chakra-ui/react';
import { FC } from 'react';
import { CardInfo } from './CardInfo/CardInfo';

interface Props {
  todo: ViewTodo;
}

export const Todo: FC<Props> = ({ todo }) => {
  return (
    <Container>
      <Link
        href="/"
        color="gray"
      >
        {'<'} Назад
      </Link>
      <Container w={'60%'}>
        <CardInfo todo={todo} />
      </Container>
    </Container>
  );
};
