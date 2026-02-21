import { query } from '@/apollo/client/client';
import { notFound } from 'next/navigation';
import { FC } from 'react';

interface Props {
  params: Promise<{ id: string }>;
}

const Page: FC<Props> = async ({ params }) => {
  let ID: number;
  try {
    const { id } = await params;
    if (Number.isNaN(+id)) {
      throw new TypeError('not a number');
    }
    const { data, error } = await query<>({
      query: ,
    });
    ID = Number(id);
  } catch (error) {
    notFound();
  }

  return <div>{ID}</div>;
};

export default Page;
