import { HttpLink } from '@apollo/client';
import { registerApolloClient, ApolloClient, InMemoryCache } from '@apollo/client-integration-nextjs';

export const makeClient = () => {
  const httpLink = new HttpLink({
    // Use an absolute URL for SSR
    uri: 'http://localhost:4000',
    fetchOptions: {
      // Optional: Next.js-specific fetch options
      // Note: This doesn't work with `export const dynamic = "force-static"`
    },
  });

  return new ApolloClient({
    cache: new InMemoryCache(),
    link: httpLink,
  });
};

export const { getClient, query, PreloadQuery } = registerApolloClient(makeClient);
