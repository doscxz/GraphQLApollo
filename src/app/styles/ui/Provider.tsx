'use client';

import { ChakraProvider, defaultSystem } from '@chakra-ui/react';
import { ColorModeProvider, type ColorModeProviderProps } from './color-mode';
import { FC } from 'react';

interface Props extends ColorModeProviderProps {
  children: React.ReactNode;
}

export const Provider: FC<Props> = ({ children, ...props }: ColorModeProviderProps) => {
  return (
    <ChakraProvider value={defaultSystem}>
      <ColorModeProvider {...props}>{children}</ColorModeProvider>
    </ChakraProvider>
  );
};
