import React from 'react';
import { Modal, notification } from 'antd';
import { useUserStore } from '../../entities/user/model/store';
import { useDeleteUser } from '../../entities/user/model/mutations';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
}

export const UserDeleteModal: React.FC<{ refetchUsers: () => void }> = ({ refetchUsers }) => {
  const { isDeleteModalOpen, selectedUser, toggleDeleteModal } = useUserStore();
  const [deleteUser, { loading }] = useDeleteUser();

  const handleOk = async () => {
    if (selectedUser) {
      try {
        const { data, errors } = await deleteUser({
          variables: { id: selectedUser.id },
          optimisticResponse: {
            deleteUser: {
              id: selectedUser.id,
              __typename: 'User',
            },
          },
        });
        if (errors) throw new Error(errors[0]?.message || 'Failed to delete user');
        if (data) {
          notification.success({ message: 'User deleted successfully' });
          toggleDeleteModal(false);
          refetchUsers();
        }
      } catch (error: any) {
        notification.error({
          message: 'Operation failed',
          description: error.message || 'Failed to delete user',
        });
      }
    }
  };

  return (
    <Modal
      title="Delete User"
      open={isDeleteModalOpen}
      onOk={handleOk}
      onCancel={() => toggleDeleteModal(false)}
      okText="Delete"
      cancelText="Cancel"
      okButtonProps={{ danger: true, loading }}
      transitionName="ant-move-up"
    >
      <p>Are you sure you want to delete {selectedUser?.name}?</p>
    </Modal>
  );
};