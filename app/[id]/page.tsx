import { query } from '@/apollo/client/client';
import { VIEW_TODO } from '@/apollo/request/query/todo/todo';
import { ResponseViewTodo, ViewTodo } from '@/apollo/request/query/todo/type';
import { Todo } from '@/components/Todo/Todo';
import { ApolloLink } from '@apollo/client';
import { notFound } from 'next/navigation';
import { FC } from 'react';

interface Props {
  params: Promise<{ id: string }>;
}

const Page: FC<Props> = async ({ params }) => {
  let ID: number;
  let data: ViewTodo;
  try {
    const { id } = await params;
    if (Number.isNaN(+id)) {
      throw new TypeError('not a number');
    }
    ID = Number(id);

    const { data: responseData, error } = await query<ResponseViewTodo>({
      query: VIEW_TODO,
      variables: {
        id: ID,
      },
    });

    if (!responseData || error?.message) {
      throw new Error(error?.message);
    }

    data = responseData.viewTodo;
  } catch (error) {
    console.log(error);
    notFound();
  }
  return <Todo todo={data} />;
};

export default Page;
