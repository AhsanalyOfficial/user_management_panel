import '@types/msw';

declare global {
  interface Window {
    __mswReady?: boolean;
  }
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
  __typename?: 'User';
}

export { User };
