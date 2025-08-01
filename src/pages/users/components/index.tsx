import React from 'react';
import { Button, Select, Space, Tooltip } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { format } from 'date-fns';
import { Tag } from 'antd';
import { useUpdateUser } from '../../../entities/user/model/mutations';

interface ActionCellProps {
  data: any;
  onEdit: (user: any) => void;
  onDelete: (user: any) => void;
}

export const ActionCell: React.FC<ActionCellProps> = ({ data, onEdit, onDelete }) => {
  return (
    <Space>
      <Button
        icon={<EditOutlined />}
        size="small"
        onClick={() => onEdit(data)}
      />
      <Button
        icon={<DeleteOutlined />}
        size="small"
        danger
        onClick={() => onDelete(data)}
      />
    </Space>
  );
};

interface DateCellProps {
  value: string;
}

export const DateCell: React.FC<DateCellProps> = ({ value }) => {
  const formattedDate = format(new Date(value), 'dd.MM.yyyy, HH:mm');
  const fullDate = new Date(value).toISOString();

  return (
    <Tooltip title={fullDate}>
      <span>{formattedDate}</span>
    </Tooltip>
  );
};

interface RoleCellProps {
  value: string;
  data: any;
}

export const RoleCell: React.FC<RoleCellProps> = ({ value, data }) => {
  const [updateUser] = useUpdateUser();

  const handleChange = (newRole: string) => {
    updateUser({
      variables: {
        id: data.id,
        input: {
          name: data.name,
          email: data.email,
          role: newRole,
          status: data.status,
        },
      },
      optimisticResponse: {
        updateUser: {
          ...data,
          role: newRole,
        },
      },
    });
  };

  return (
    <Select
      value={value}
      onChange={handleChange}
      style={{ width: 120 }}
      options={[
        { value: 'admin', label: 'Admin' },
        { value: 'user', label: 'User' },
        { value: 'moderator', label: 'Moderator' },
      ]}
    />
  );
};

interface StatusCellProps {
  value: string;
}

export const StatusCell: React.FC<StatusCellProps> = ({ value }) => {
  const colorMap: Record<string, string> = {
    active: 'green',
    banned: 'red',
    pending: 'yellow',
  };

  return <Tag color={colorMap[value.toLowerCase()]}>{value}</Tag>;
};
