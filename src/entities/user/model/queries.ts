import { gql, useQuery, QueryHookOptions } from '@apollo/client';
import { useUserStore } from './store';
import type { User } from '../../../types/global';

export const GET_USERS = gql`
  query GetUsers {
    users {
      id
      name
      email
      role
      status
      createdAt
    }
  }
`;

export const useUsers = (options?: Partial<QueryHookOptions<{ users: User[] }>>) => {
  const { setUsers } = useUserStore();
  return useQuery<{ users: User[] }>(GET_USERS, {
    fetchPolicy: 'network-only',
    ...options,
    onCompleted: (data) => {
      console.log('Query completed with data:', data);
      setUsers(data?.users || []);
    },
    onError: (error) => {
      console.error('Query error:', error);
    },
  });
};