import { query } from '@/apollo/client/client';
import MainPage from '../src/pagete/main/MainPage';
import { PREVIEW_TODOS } from '@/apollo/request/query/todo/todo';
import { ResponsePreviewTodo } from '@/apollo/request/query/todo/type';

const Page = async () => {
  let response;
  let errorRes;
  try {
    const { data, error } = await query<ResponsePreviewTodo>({
      query: PREVIEW_TODOS,
    });
    response = data;
    errorRes = error;
  } catch (error) {
    console.log(error instanceof Error ? error : new Error(`${error}`));
    response = null;
    errorRes = error;
  }

  const loadingPreviewTodos = !response && !errorRes;
  const previewTodos = response?.previewTodos;
  const previewUser = response?.userWithTodo;

  return (
    <MainPage
      previewUser={previewUser}
      loadingPreviewTodos={loadingPreviewTodos}
      previewTodos={previewTodos}
      errorPreviewTodos={!!errorRes}
    />
  );
};
export default Page;
