'use client';

import { from } from '@apollo/client';
import { HttpLink } from '@apollo/client';
import { ApolloNextAppProvider, ApolloClient, InMemoryCache } from '@apollo/client-integration-nextjs';
import { FC } from 'react';
import { loggerLink } from '../link/link';
import { ApolloLink } from '@apollo/client';

function makeClient() {
  const httpLink = new HttpLink({
    // Use an absolute URL for SSR
    uri: 'http://localhost:4000',
    fetchOptions: {
      // Optional: Next.js-specific fetch options
      // Note: This doesn't work with `export const dynamic = "force-static"`
    },
  });
  const link = ApolloLink.from([loggerLink, httpLink]);

  return new ApolloClient({
    cache: new InMemoryCache(),
    link,
  });
}

interface Props {
  children: React.ReactNode;
}

export const ApolloWrapper: FC<Props> = ({ children }) => {
  return <ApolloNextAppProvider makeClient={makeClient}>{children}</ApolloNextAppProvider>;
};
