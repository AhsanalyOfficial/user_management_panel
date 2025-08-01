import { gql, useMutation } from '@apollo/client';
import { GET_USERS } from './queries';
import type { User } from '../../../types/global';

export const CREATE_USER = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      name
      email
      role
      status
      createdAt
    }
  }
`;

export const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {
    updateUser(id: $id, input: $input) {
      id
      name
      email
      role
      status
      createdAt
    }
  }
`;

export const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id) {
      id
    }
  }
`;

export const useCreateUser = () => {
  return useMutation<{ createUser: User }, { input: Omit<User, 'id' | 'createdAt'> }>(
    CREATE_USER,
    {
      update(cache, { data }) {
        if (data?.createUser) {
          const existingUsers = cache.readQuery<{ users: User[] }>({ query: GET_USERS });
          if (existingUsers) {
            cache.writeQuery({
              query: GET_USERS,
              data: {
                users: [...existingUsers.users, data.createUser],
              },
            });
          }
        }
      },
    }
  );
};

export const useUpdateUser = () => {
  return useMutation<
    { updateUser: User },
    { id: string; input: Partial<Omit<User, 'id' | 'createdAt'>> }
  >(UPDATE_USER, {
    update(cache, { data }) {
      if (data?.updateUser) {
        cache.writeFragment({
          id: `User:${data.updateUser.id}`,
          fragment: gql`
            fragment UpdatedUser on User {
              id
              name
              email
              role
              status
              createdAt
            }
          `,
          data: data.updateUser,
        });
      }
    },
  });
};

export const useDeleteUser = () => {
  return useMutation<
    { deleteUser: { id: string; __typename?: 'User' } },
    { id: string }
  >(DELETE_USER, {
    update(cache, { data }) {
      if (data?.deleteUser) {
        const existingUsers = cache.readQuery<{ users: User[] }>({ query: GET_USERS });
        if (existingUsers) {
          cache.writeQuery({
            query: GET_USERS,
            data: {
              users: existingUsers.users.filter((user) => user.id !== data.deleteUser.id),
            },
          });
        }
      }
    },
  });
};