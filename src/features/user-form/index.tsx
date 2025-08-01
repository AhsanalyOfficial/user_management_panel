import React from 'react';
import { Modal, Form, Input, Select, notification } from 'antd';
import { useUserStore } from '../../entities/user/model/store';
import { useCreateUser, useUpdateUser } from '../../entities/user/model/mutations';

export const UserFormModal: React.FC<{ refetchUsers: () => void }> = ({ refetchUsers }) => {
  const { isFormModalOpen, selectedUser, toggleFormModal } = useUserStore();
  const [form] = Form.useForm();
  const [createUser, { loading: createLoading, error: createError }] = useCreateUser();
  const [updateUser, { loading: updateLoading, error: updateError }] = useUpdateUser();

  React.useEffect(() => {
    if (selectedUser) {
      form.setFieldsValue({
        name: selectedUser.name,
        email: selectedUser.email,
        role: selectedUser.role,
        status: selectedUser.status,
      });
    } else {
      form.resetFields();
    }
  }, [selectedUser, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (selectedUser) {
        const { data, errors } = await updateUser({
          variables: { id: selectedUser.id, input: values },
          optimisticResponse: {
            updateUser: {
              ...selectedUser,
              ...values,
              __typename: 'User',
            },
          },
        });
        if (errors) throw new Error(errors[0]?.message || 'Failed to update user');
        if (data) notification.success({ message: 'User updated successfully' });
      } else {
        const { data, errors } = await createUser({
          variables: { input: values },
          optimisticResponse: {
            createUser: {
              id: `temp-${Math.random().toString(36).substr(2, 9)}`,
              createdAt: new Date().toISOString(),
              ...values,
              __typename: 'User',
            },
          },
        });
        if (errors) throw new Error(errors[0]?.message || 'Failed to create user');
        if (data) notification.success({ message: 'User created successfully' });
      }
      toggleFormModal(false);
      form.resetFields();
      refetchUsers();
    } catch (error: any) {
      notification.error({
        message: 'Operation failed',
        description: error.message || (selectedUser ? 'Failed to update user' : 'Failed to create user'),
      });
    }
  };

  return (
    <Modal
      title={selectedUser ? 'Edit User' : 'Add User'}
      open={isFormModalOpen}
      onOk={handleOk}
      onCancel={() => {
        toggleFormModal(false);
        form.resetFields();
      }}
      okText="Save"
      cancelText="Cancel"
      okButtonProps={{ loading: createLoading || updateLoading }}
      style={{ padding: 24 }}
      transitionName="ant-move-up"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: 'Please input the name!' }]}
        >
          <Input placeholder="Enter user name" />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please input the email!' },
            { type: 'email', message: 'Please enter a valid email!' },
          ]}
        >
          <Input placeholder="Enter user email" />
        </Form.Item>
        <Form.Item
          name="role"
          label="Role"
          rules={[{ required: true, message: 'Please select a role!' }]}
        >
          <Select placeholder="Select role">
            <Select.Option value="admin">Admin</Select.Option>
            <Select.Option value="user">User</Select.Option>
            <Select.Option value="moderator">Moderator</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="status"
          label="Status"
          rules={[{ required: true, message: 'Please select a status!' }]}
        >
          <Select placeholder="Select status">
            <Select.Option value="active">Active</Select.Option>
            <Select.Option value="banned">Banned</Select.Option>
            <Select.Option value="pending">Pending</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};