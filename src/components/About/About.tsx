'use client';
import { USER_NAME } from '@/apollo/request/query/user/user';
import { useSuspenseQuery } from '@apollo/client/react';
import { Box, Container, Heading, Text } from '@chakra-ui/react';
import { FC } from 'react';

export const About: FC = () => {
  const { data } = useSuspenseQuery<NameUsers>(USER_NAME);

  return (
    <Box>
      <Text
        w={'fit-content'}
        m={'0 auto'}
      >
        "...Loading", который мы видим при загрузке страницы, сделан с помощью тэга Suspense
      </Text>
      <Box
        w={'fit-content'}
        m={'0 auto'}
      >
        <Heading>ALL USERS:</Heading>
        {data?.nameUsers.map((user) => (
          <Text key={user.name}> - {user.name}</Text>
        ))}
      </Box>
    </Box>
  );
};
