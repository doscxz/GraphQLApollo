import { ApolloLink } from '@apollo/client';

//midleware подключается при каждом new ApolloClient
export const loggerLink = new ApolloLink((operation, forward) => {
  console.log('Operation:', operation.operationName);
  return forward(operation);
});
