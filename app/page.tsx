import { query } from '@/apollo/client/client';
import MainPage from '../src/pagete/main/MainPage';
import { PREVIEW_TODOS, ResponsePreviewTodo } from '@/apollo/request/query/todo/todo';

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

  return (
    <MainPage
      loadingPreviewTodos={loadingPreviewTodos}
      previewTodos={previewTodos}
      errorPreviewTodos={!!errorRes}
    />
  );
};
export default Page;
