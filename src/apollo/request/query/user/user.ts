import { gql } from '@apollo/client';

export const USER_NAME = gql`
  query NAME_USERS {
    nameUsers: allUsers {
      name
    }
  }
`;
