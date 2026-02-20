import React, { FC } from 'react';
import { Provider } from '@/app/styles/ui/Provider';
import { ApolloWrapper } from '@/apollo/provider/ApolloWrapper';

interface Props {
  children: React.ReactNode;
}

const RootLayout: FC<Props> = ({ children }) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <Provider>
          <ApolloWrapper>{children}</ApolloWrapper>
        </Provider>
      </body>
    </html>
  );
};

export default RootLayout;
