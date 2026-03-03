import { ApolloLink } from '@apollo/client';
import { HttpLink } from '@apollo/client';
import { registerApolloClient, ApolloClient, InMemoryCache } from '@apollo/client-integration-nextjs';
import { loggerLink } from '../link/link';

export const makeClient = () => {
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
    link: link,
  });
};

export const { getClient, query, PreloadQuery } = registerApolloClient(makeClient);
