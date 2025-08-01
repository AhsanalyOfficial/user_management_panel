import { graphql, HttpResponse } from 'msw';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
}

interface CreateUserVariables {
  input: Omit<User, 'id' | 'createdAt'>;
}

interface UpdateUserVariables {
  id: string;
  input: Partial<Omit<User, 'id' | 'createdAt'>>;
}

interface DeleteUserVariables {
  id: string;
}

let users: User[] = [
  {
    id: '1',
    name: 'Ali Khan',
    email: 'ali.khan@gmail.com',
    role: 'admin',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Fatima Ahmed',
    email: 'fatima.ahmed@gmail.com',
    role: 'user',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Hassan Raza',
    email: 'hassan.raza@gmail.com',
    role: 'moderator',
    status: 'banned',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Ayesha Siddiqui',
    email: 'ayesha.siddiqui@gmail.com',
    role: 'user',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Usman Tariq',
    email: 'usman.tariq@gmail.com',
    role: 'admin',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    name: 'Hina Qureshi',
    email: 'hina.qureshi@gmail.com',
    role: 'moderator',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
  {
    id: '7',
    name: 'Zain Ali',
    email: 'zain.ali@gmail.com',
    role: 'user',
    status: 'banned',
    createdAt: new Date().toISOString(),
  },
  {
    id: '8',
    name: 'Sara Iqbal',
    email: 'sara.iqbal@gmail.com',
    role: 'admin',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: '9',
    name: 'Bilal Sheikh',
    email: 'bilal.sheikh@gmail.com',
    role: 'moderator',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: '10',
    name: 'Mariam Nawaz',
    email: 'mariam.nawaz@gmail.com',
    role: 'user',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
];

export const handlers = [
  graphql.query('GetUsers', () => {
    console.log('MSW: Handling GetUsers query');
    return HttpResponse.json({
      data: { users },
    });
  }),
  graphql.mutation<{ createUser: User }, CreateUserVariables>('CreateUser', ({ variables }) => {
    const { input } = variables;
    if (!input.name || !input.email || !input.role || !input.status) {
      return HttpResponse.json({
        errors: [{ message: 'All fields are required' }],
      });
    }
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      ...input,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    return HttpResponse.json({
      data: { createUser: newUser },
    });
  }),
  graphql.mutation<{ updateUser: User }, UpdateUserVariables>('UpdateUser', ({ variables }) => {
    const { id, input } = variables;
    const userIndex = users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      return HttpResponse.json({
        errors: [{ message: 'User not found' }],
      });
    }
    users[userIndex] = { ...users[userIndex], ...input };
    return HttpResponse.json({
      data: { updateUser: users[userIndex] },
    });
  }),
  graphql.mutation<{ deleteUser: { id: string } }, DeleteUserVariables>(
    'DeleteUser',
    ({ variables }) => {
      const { id } = variables;
      const userExists = users.some((user) => user.id === id);
      if (!userExists) {
        return HttpResponse.json({
          errors: [{ message: 'User not found' }],
        });
      }
      users = users.filter((user) => user.id !== id);
      return HttpResponse.json({
        data: { deleteUser: { id } },
      });
    }
  ),
];