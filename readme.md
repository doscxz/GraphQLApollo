# GraphQL + Apollo — Performance Review Project

Данный проект создан в рамках **performance review** и служит практическим ознакомлением с технологиями **GraphQL** и **Apollo Client** в связке с **Next.js 16 (App Router)**.

---

## Запуск проекта

Требования: **Node.js 24+**, **Yarn**

```bash
# 1. Установить зависимости
yarn install

# 2. Запустить одновременно Next.js и GraphQL-сервер
yarn dev
```

Команда `yarn dev` запускает два процесса параллельно через `concurrently`:

| Процесс             | Адрес                   | Описание         |
| ------------------- | ----------------------- | ---------------- |
| Next.js (frontend)  | `http://localhost:3000` | React-приложение |
| json-graphql-server | `http://localhost:4000` | Mock GraphQL API |

GraphQL Playground доступен по адресу `http://localhost:4000`

---

## Стек и структура

### Структура файлов

```text
├── db.js                                        # База данных (JSON): todos + users
├── app/
│   ├── layout.tsx                               # Root layout, провайдеры
│   ├── page.tsx                                 # Главная страница (SSR-запрос)
│   └── [id]/page.tsx                            # Страница конкретного todo (SSR + динамический роут)
└── src/
    ├── apollo/
    │   ├── client/client.ts                     # Apollo Client для SSR (getClient, query, PreloadQuery)
    │   ├── provider/ApolloWrapper.tsx           # Apollo Provider для CSR-компонентов
    │   └── request/query/
    │       ├── todo/todo.ts                     # gql-запросы: PREVIEW_TODOS, VIEW_TODO, мутация комментариев
    │       ├── todo/type.ts                     # TypeScript-типы для todo-запросов
    │       └── user/user.ts                     # gql-запрос USER_NAME

```

---

## GraphQL

### Что такое GraphQL и зачем он нужен

GraphQL — **язык запросов к API**, разработанный Facebook в 2012 году и открытый в 2015-м. Он задаёт формат взаимодействия между клиентом и сервером, не привязываясь к конкретному хранилищу данных или транспорту.

Главная идея: **клиент сам описывает, какие данные ему нужны**, а сервер возвращает ровно то, что было запрошено — не больше, не меньше.

### Проблемы REST, которые решает GraphQL

**Over-fetching** — REST возвращает всё поле объекта, даже если клиенту нужно только два из десяти полей:

**Under-fetching** — для получения связанных данных нужно делать несколько запросов:

С GraphQL оба сценария решаются одним запросом.

### Когда GraphQL особенно полезен

- **Мобильные приложения** — трафик дорог, нужны минимальные ответы
- **Сложные UI** — разные компоненты запрашивают разные срезы одних данных
- **Несколько клиентов** (web, mobile, TV) — каждый описывает свою потребность
- **Быстро меняющиеся требования к данным** — добавляется поле в запрос, без изменения сервера
- **Агрегация нескольких источников** — GraphQL-сервер может объединять REST API, базы данных, микросервисы в одну точку доступа

### Основные понятия GraphQL

**Schema** — контракт между клиентом и сервером. Описывает типы данных и доступные операции:

```graphql
type Todo {
  id: ID!
  title: String!
  completed: Boolean!
  description: String
  userId: Int
  comments: JSON
}

type Query {
  Todo(id: ID!): Todo
  allTodos: [Todo]
}

type Mutation {
  updateTodo(id: ID!, comments: JSON): Todo
}
```

**Query** — операция чтения данных. Декларативно описывает нужную форму ответа:

```graphql
query VIEW_TODO($id: ID!) {
  viewTodo: Todo(id: $id) {
    id
    title
    completed
    description
    comments
  }
}
```

`viewTodo` — это **alias**: переименовываем поле ответа для удобства работы на клиенте.
`$id: ID!` — переменная с восклицательным знаком означает обязательный параметр.

**Mutation** — операция записи (создание, обновление, удаление):

```graphql
mutation COMMENT_TODO($id: ID!, $comments: JSON!) {
  commentTodo: updateTodo(id: $id, comments: $comments) {
    comments
  }
}
```

**Resolver** — функция на сервере, которая знает, как получить данные для каждого поля.

**Introspection** — GraphQL может рассказать о самом себе: клиент способен запросить схему и узнать все доступные типы и операции. Это основа GraphQL Playground / Explorer.

---

## Apollo Client

### Что такое Apollo

**Apollo Client** — это полноценный state management для данных, приходящих из GraphQL. Это не просто HTTP-клиент для GraphQL-запросов — Apollo берёт на себя:

- выполнение запросов и мутаций
- нормализованное кеширование (`InMemoryCache`)
- управление состоянием загрузки и ошибок
- реактивное обновление UI при изменении кеша
- поддержку SSR (в том числе Next.js App Router)

### Инициализация клиента

В проекте Apollo Client создаётся через фабричную функцию. Это важно для SSR: каждый серверный запрос получает свой изолированный экземпляр клиента.

**[src/apollo/client/client.ts](src/apollo/client/client.ts)** — серверный клиент:

```ts
import { HttpLink } from '@apollo/client';
import { registerApolloClient, ApolloClient, InMemoryCache } from '@apollo/client-integration-nextjs';

export const makeClient = () => {
  const httpLink = new HttpLink({
    uri: 'http://localhost:4000',
  });

  return new ApolloClient({
    cache: new InMemoryCache(),
    link: httpLink,
  });
};

export const { getClient, query, PreloadQuery } = registerApolloClient(makeClient);
```

`registerApolloClient` — утилита из `@apollo/client-integration-nextjs`, которая корректно изолирует экземпляры клиента на сервере и не создаёт утечек между запросами.

**[src/apollo/provider/ApolloWrapper.tsx](src/apollo/provider/ApolloWrapper.tsx)** — клиентский провайдер:

```tsx
'use client';

import { ApolloNextAppProvider, ApolloClient, InMemoryCache } from '@apollo/client-integration-nextjs';

function makeClient() {
  const httpLink = new HttpLink({ uri: 'http://localhost:4000' });
  return new ApolloClient({ cache: new InMemoryCache(), link: httpLink });
}

export const ApolloWrapper = ({ children }) => (
  <ApolloNextAppProvider makeClient={makeClient}>{children}</ApolloNextAppProvider>
);
```

`ApolloNextAppProvider` — обёртка, совместимая с React Server Components. Клиентские компоненты (`'use client'`) получают доступ к Apollo через этот провайдер и могут использовать хуки `useQuery`, `useMutation`, `useLazyQuery`.

### Link — слой транспорта

`HttpLink` — стандартный транспорт, отправляет запросы через HTTP POST. Apollo поддерживает цепочки (`ApolloLink`), что позволяет добавлять промежуточные слои

В проекте реализован `loggerLink` ([src/apollo/link/link.ts](src/apollo/link/link.ts)):

```ts
export const loggerLink = new ApolloLink((operation, forward) => {
  console.log('Operation:', operation.operationName);
  return forward(operation);
});
```

Каждый `ApolloLink` получает объект `operation` (имя запроса, переменные, заголовки) и функцию `forward` — вызов следующего звена в цепочке. Не вызвать `forward` — значит оборвать цепочку и не отправить запрос.

Типичные виды Link в Apollo:

- `HttpLink` — HTTP-транспорт
- `WebSocketLink` — для GraphQL Subscriptions (real-time)
- `RetryLink` — автоматические повторные попытки при ошибке
- `BatchHttpLink` — объединяет несколько запросов в один HTTP-запрос

### InMemoryCache — нормализованный кеш

`InMemoryCache` — главная суперсила Apollo. Он хранит данные в нормализованном виде: каждый объект с `id` и `__typename` сохраняется отдельно по ключу вида `Todo:1`, `User:2`.

Это означает: если один запрос обновил `Todo:1`, все компоненты, читающие этот объект из кеша, автоматически перерисуются — даже если они делали разные запросы.

```json
// InMemoryCache хранит:
{
  "Todo:1": { id: "1", title: "Learn GraphQL", completed: false, ... },
  "Todo:2": { id: "2", title: "Build a GraphQL API", completed: true, ... },
  "ROOT_QUERY": {
    "allTodos": [{ __ref: "Todo:1" }, { __ref: "Todo:2" }]
  }
}
```

### `fetchPolicy` — когда идти в сеть, когда в кеш

По умолчанию Apollo сначала смотрит в кеш, и только если данных нет — идёт на сервер. Это поведение управляется через `fetchPolicy`:

| Политика | Поведение |
| --- | --- |
| `cache-first` | Читает из кеша, на сервер только если кеш пуст (по умолчанию) |
| `cache-and-network` | Сразу отдаёт из кеша, параллельно делает запрос и обновляет |
| `network-only` | Всегда ходит на сервер, кеш обновляет, но не читает |
| `no-cache` | Всегда ходит на сервер, кеш не трогает |
| `cache-only` | Только кеш, при отсутствии данных — ошибка |

```ts
const { data } = useQuery(PREVIEW_TODOS, {
  fetchPolicy: 'cache-and-network', // показываем старые данные сразу, обновляем в фоне
});
```

`cache-and-network` — хороший выбор для списков, где важна свежесть данных, но нежелательно мигание загрузки.

### SSR-запрос через `query()`

В серверных компонентах (`app/page.tsx`, `app/[id]/page.tsx`) Apollo используется напрямую через функцию `query`:

```ts
// app/page.tsx
const { data, error } = await query<ResponsePreviewTodo>({
  query: PREVIEW_TODOS,
});
```

Это полноценный серверный рендеринг: данные fetching происходит на сервере до отдачи HTML клиенту. Никакого мигания загрузки, контент доступен сразу.

### `useMutation` — мутации на клиенте

В компоненте `InputBox.tsx` используется хук `useMutation` для добавления комментария к todo:

```ts
// src/components/Todo/CardInfo/Chat/InputBox/InputBox.tsx
const [addTodo, { data }] = useMutation(UPDATE_COMMENT_TODO);

const handleSubmit = () => {
  addTodo({
    variables: {
      id: todoId,
      comments: newComment,
    },
  });
};
```

`useMutation` возвращает кортеж: `[функция-мутации, { data, loading, error }]`. Мутация выполняется только при вызове функции (не автоматически при рендере). После успешной мутации Apollo автоматически обновляет кеш, если ответ мутации содержит те же поля, что уже закешированы.

### `useQuery` и `useLazyQuery`

`useQuery` — основной хук для чтения данных в клиентских компонентах. Запрос выполняется автоматически при монтировании компонента:

```ts
const { data, loading, error, refetch } = useQuery(PREVIEW_TODOS);
```

`useLazyQuery` — запрос выполняется только при явном вызове, удобно для поиска или запросов по событию:

```ts
const [fetchUser, { data, loading }] = useLazyQuery(USER_NAME);

// Выполняется только при вызове:
fetchUser({ variables: { id: 1 } });
```

### `refetchQueries` — инвалидация кеша после мутации

После мутации часто нужно обновить связанные данные. Apollo позволяет явно указать, какие запросы нужно перевыполнить:

```ts
// Типичный паттерн (расширение текущего подхода):
const [addComment] = useMutation(UPDATE_COMMENT_TODO, {
  refetchQueries: [{ query: VIEW_TODO, variables: { id: todoId } }],
});
```

В проекте `refetch` вызывается вручную (`handleRefetchTodo()`), что даёт тот же результат.

### Optimistic UI — мгновенный отклик без ожидания сервера

При мутации есть задержка сети. `optimisticResponse` позволяет Apollo **сразу** обновить UI предполагаемым результатом, а когда придёт настоящий ответ — синхронизировать. Если сервер вернёт ошибку, Apollo откатит изменение.

```ts
const [addComment] = useMutation(UPDATE_COMMENT_TODO, {
  optimisticResponse: {
    commentTodo: {
      __typename: 'Todo',
      comments: [...comments, { id: 'temp-id', content: valueInput }],
    },
  },
});
```

Пользователь видит результат мгновенно — даже при медленном интернете.

### `fetchMore` — пагинация и догрузка данных

`fetchMore` позволяет догрузить дополнительные данные и **смёржить** их с уже закешированными. Основной паттерн для пагинации и бесконечной прокрутки:

```ts
const { data, fetchMore } = useQuery(PREVIEW_TODOS, {
  variables: { page: 1, perPage: 10 },
});

const loadMore = () => {
  fetchMore({
    variables: { page: 2, perPage: 10 },
    updateQuery: (prev, { fetchMoreResult }) => ({
      allTodos: [...prev.allTodos, ...fetchMoreResult.allTodos],
    }),
  });
};
```

### Fragments — переиспользуемые куски запроса

Fragment — именованный набор полей, который можно использовать в нескольких запросах. Помогает не дублировать одни и те же поля и держать запросы согласованными.

```graphql
fragment TodoFields on Todo {
  id
  title
  completed
  description
}

query PREVIEW_TODOS {
  allTodos {
    ...TodoFields
    userId
  }
}

query VIEW_TODO($id: ID!) {
  Todo(id: $id) {
    ...TodoFields
    comments
  }
}
```

В Apollo Client фрагменты объявляются через `gql` и передаются в основной запрос через `${FRAGMENT_NAME}`:

```ts
const TODO_FIELDS = gql`
  fragment TodoFields on Todo {
    id
    title
    completed
    description
  }
`;

const PREVIEW_TODOS = gql`
  ${TODO_FIELDS}
  query PREVIEW_TODOS {
    allTodos {
      ...TodoFields
      userId
    }
  }
`;
```

### Subscriptions — real-time данные

Subscription — третий тип операции в GraphQL наряду с query и mutation. Работает через WebSocket: сервер сам проталкивает данные клиенту при каждом изменении, без опроса.

```graphql
subscription ON_TODO_UPDATED {
  todoUpdated {
    id
    title
    completed
  }
}
```

На стороне Apollo клиент требует `WebSocketLink` вместо `HttpLink` (или их комбинацию через `split`):

```ts
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';
import { split, HttpLink } from '@apollo/client';
import { getMainDefinition } from '@apollo/client/utilities';

const wsLink = new GraphQLWsLink(createClient({ url: 'ws://localhost:4000/graphql' }));

// HTTP для query/mutation, WebSocket для subscriptions:
const link = split(
  ({ query }) => {
    const def = getMainDefinition(query);
    return def.kind === 'OperationDefinition' && def.operation === 'subscription';
  },
  wsLink,
  httpLink,
);
```

В компоненте используется хук `useSubscription`:

```ts
const { data } = useSubscription(ON_TODO_UPDATED);
```

### Reactive Variables — локальный стейт через Apollo

`makeVar` создаёт реактивную переменную — локальное состояние, которое хранится в Apollo Client и вызывает перерендер при изменении. Это альтернатива `useState`/`useContext` для глобального UI-состояния, которое не нужно синхронизировать с сервером.

```ts
import { makeVar, useReactiveVar } from '@apollo/client';

// Объявление:
export const selectedTodoId = makeVar<string | null>(null);

// Чтение в компоненте (реактивно, перерендерится при изменении):
const id = useReactiveVar(selectedTodoId);

// Запись из любого места:
selectedTodoId('42');
```

Можно также читать реактивные переменные прямо в GraphQL-запросах через `field policies` в `InMemoryCache`, объединяя локальный и серверный стейт в одном `useQuery`.

### Apollo DevTools

Расширение для браузера (Chrome / Firefox), которое добавляет вкладку Apollo в DevTools. Позволяет:

- просматривать содержимое `InMemoryCache` в реальном времени
- видеть историю всех выполненных запросов и мутаций с переменными и ответами
- запускать произвольные GraphQL-запросы прямо из браузера

Незаменимо при отладке — можно сразу увидеть, что лежит в кеше и почему компонент не перерисовывается.

### `PreloadQuery` и Suspense

Apollo поддерживает паттерн **Preload + Suspense**: сервер начинает fetching, а клиент подхватывает поток данных, не дожидаясь полной загрузки:

```tsx
// Server Component
<PreloadQuery query={PREVIEW_TODOS}>
  <Suspense fallback={<Spinner />}>
    <TodoList />
  </Suspense>
</PreloadQuery>;

// Client Component
function TodoList() {
  const { data } = useReadQuery(queryRef); // данные стримятся с сервера
}
```

Это позволяет показывать интерфейс по мере поступления данных, не блокируя рендер.

---

## Как всё связано в этом проекте

```text
json-graphql-server (db.js)
        ↓  HTTP :4000
Apollo Client (SSR)          Apollo Client (CSR)
 └─ query() в Server Components  └─ useMutation() в Client Components
        ↓                                ↓
    app/page.tsx                  InputBox.tsx
    app/[id]/page.tsx             (добавление комментариев)
        ↓
  Server-side render → HTML → браузер
```

1. `db.js` описывает данные (todos, users) — `json-graphql-server` автоматически генерирует из них полноценную GraphQL-схему с query, mutation и фильтрацией.
2. Next.js Server Components выполняют Apollo-запросы на сервере через `query()` — данные приходят в HTML.
3. Клиентские компоненты (`'use client'`) используют `useMutation` через `ApolloWrapper`-провайдер — мутации идут напрямую из браузера.
