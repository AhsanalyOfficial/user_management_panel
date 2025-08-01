import { useQuery } from '@apollo/client';
import { GET_USERS } from '../../entities/user/model/queries';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
}

export const useUserCache = () => {
  const { data, loading, error } = useQuery<{ users: User[] }>(GET_USERS);
  return { users: data?.users || [], loading, error };
};