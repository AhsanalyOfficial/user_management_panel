import React from 'react';
import { Select } from 'antd';
import { useUpdateUser } from '../../../entities/user/model/mutations';

interface RoleCellProps {
  value: string;
  data: any;
}

export const RoleCell: React.FC<RoleCellProps> = ({ value, data }) => {
  const [updateUser, { loading }] = useUpdateUser();

  const handleChange = async (newRole: string) => {
    try {
      await updateUser({
        variables: {
          id: data.id,
          input: { role: newRole },
        },
        optimisticResponse: {
          updateUser: {
            ...data,
            role: newRole,
            __typename: 'User',
          },
        },
      });
    } catch (error: any) {
      console.error('Failed to update role:', error);
    }
  };

  return (
    <Select
      value={value}
      onChange={handleChange}
      style={{ width: 120 }}
      disabled={loading}
      options={[
        { value: 'admin', label: 'Admin' },
        { value: 'user', label: 'User' },
        { value: 'moderator', label: 'Moderator' },
      ]}
    />
  );
};