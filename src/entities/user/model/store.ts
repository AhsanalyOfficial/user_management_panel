import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
}

interface UserStore {
  isFormModalOpen: boolean;
  isDeleteModalOpen: boolean;
  selectedUser: User | null;
  users: User[];
  toggleFormModal: (open: boolean) => void;
  toggleDeleteModal: (open: boolean) => void;
  setSelectedUser: (user: User | null) => void;
  setUsers: (users: User[]) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  isFormModalOpen: false,
  isDeleteModalOpen: false,
  selectedUser: null,
  users: [],
  toggleFormModal: (open) => set({ isFormModalOpen: open }),
  toggleDeleteModal: (open) => set({ isDeleteModalOpen: open }),
  setSelectedUser: (user) => set({ selectedUser: user }),
  setUsers: (users) => set({ users }),
}));