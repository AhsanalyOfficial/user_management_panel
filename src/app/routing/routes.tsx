import { RouteObject } from 'react-router-dom';
import { UsersPage } from '../../pages/users';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <UsersPage />,
  },
];