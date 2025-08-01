import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Button,
  Space,
  Spin,
  Card,
  Typography,
  Input,
  Select,
  theme,
} from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useUserStore } from "../../entities/user/model/store";
import { useUsers } from "../../entities/user/model/queries";
import { UserFormModal } from "../../features/user-form";
import { UserDeleteModal } from "../../features/user-delete";
import { StatusCell, RoleCell, DateCell, ActionCell } from "./components";
import styles from "./styles.module.css";
import type { AgGridReact as AgGridReactType } from "ag-grid-react";
import type { ColDef, ValueGetterParams } from "ag-grid-community";
import { User } from "../../types/global";
import { AllCommunityModule } from "ag-grid-community";

const { Title, Text } = Typography;
const { useToken } = theme;

export const UsersPage: React.FC = () => {
  const { token } = useToken();
  const [gridReady, setGridReady] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [roleFilter, setRoleFilter] = useState<string | undefined>(undefined);
  const [statusFilter, setStatusFilter] = useState<string | undefined>(
    undefined
  );
  const { data, loading, error, refetch } = useUsers({
    fetchPolicy: "network-only",
  });
  const { setSelectedUser, toggleFormModal, toggleDeleteModal } =
    useUserStore();
  const gridRef = useRef<AgGridReactType<User>>(null);

  const rowData = useMemo(() => data?.users || [], [data?.users]);

  const columnDefs = useMemo<ColDef<User>[]>(
    () => [
      {
        field: "id",
        headerName: "ID",
        width: 80,
        sortable: true,
        filter: true,
        headerClass: styles.headerCell,
        cellClass: styles.cell,
      },
      {
        field: "name",
        headerName: "Name",
        sortable: true,
        filter: true,
        headerClass: styles.headerCell,
        cellClass: styles.cell,
      },
      {
        field: "email",
        headerName: "Email",
        filter: true,
        headerClass: styles.headerCell,
        cellClass: styles.cell,
      },
      {
        field: "role",
        headerName: "Role",
        cellRenderer: RoleCell,
        filter: true,
        valueGetter: (params: ValueGetterParams<User>) => params.data?.role,
        headerClass: styles.headerCell,
        cellClass: styles.cell,
      },
      {
        field: "status",
        headerName: "Status",
        cellRenderer: StatusCell,
        filter: true,
        valueGetter: (params: ValueGetterParams<User>) => params.data?.status,
        headerClass: styles.headerCell,
        cellClass: styles.cell,
      },
      {
        field: "createdAt",
        headerName: "Created",
        sortable: true,
        cellRenderer: DateCell,
        valueGetter: (params: ValueGetterParams<User>) =>
          params.data?.createdAt,
        headerClass: styles.headerCell,
        cellClass: styles.cell,
      },
      {
        headerName: "Actions",
        cellRenderer: ActionCell,
        cellRendererParams: {
          onEdit: (user: User) => {
            setSelectedUser(user);
            toggleFormModal(true);
          },
          onDelete: (user: User) => {
            setSelectedUser(user);
            toggleDeleteModal(true);
          },
        },
        valueGetter: () => null,
        filter: false,
        sortable: false,
        headerClass: styles.headerCell,
        pinned: "right",
        width: 120,
        cellClass: styles.actionsCell,
      },
    ],
    []
  );

  useEffect(() => {
    if (gridRef.current?.api && gridReady) {
      gridRef.current.api.setFilterModel({
        name: searchText
          ? { filterType: "text", type: "contains", filter: searchText }
          : null,
        email: searchText
          ? { filterType: "text", type: "contains", filter: searchText }
          : null,
        role: roleFilter
          ? { filterType: "text", type: "equals", filter: roleFilter }
          : null,
        status: statusFilter
          ? { filterType: "text", type: "equals", filter: statusFilter }
          : null,
      });
    }
  }, [searchText, roleFilter, statusFilter, gridReady]);

  useEffect(() => {
    if (gridReady && rowData.length > 0) {
      gridRef.current?.api.sizeColumnsToFit();
    }
  }, [rowData, gridReady]);

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <Spin size="large" tip="Loading users..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <Alert
          message="Error loading users"
          description={error.message}
          type="error"
          showIcon
        />
        <Button onClick={() => refetch()}>Retry</Button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Card className={styles.card} bordered={false}>
        <div className={styles.header}>
          <div>
            <Title level={3} className={styles.title}>
              User Management
            </Title>
            <Text type="secondary" className={styles.subtitle}>
              Manage your organization's users and permissions
            </Text>
          </div>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setSelectedUser(null);
              toggleFormModal(true);
            }}
            className={styles.addButton}
          >
            Add User
          </Button>
        </div>

        <div className={styles.toolbar}>
          <Input
            className={styles.searchInput}
            placeholder="Search by name or email"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
          />
          <Space size="middle">
            <Select
              className={styles.filterSelect}
              placeholder="Filter by role"
              value={roleFilter}
              onChange={setRoleFilter}
              allowClear
              options={[
                { value: "admin", label: "Admin" },
                { value: "user", label: "User" },
                { value: "moderator", label: "Moderator" },
              ]}
            />
            <Select
              className={styles.filterSelect}
              placeholder="Filter by status"
              value={statusFilter}
              onChange={setStatusFilter}
              allowClear
              options={[
                { value: "active", label: "Active" },
                { value: "banned", label: "Banned" },
                { value: "pending", label: "Pending" },
              ]}
            />
            <div className={styles.userCount}>
              <Text type="secondary">{rowData.length} users</Text>
            </div>
          </Space>
        </div>

        <div className={styles.gridWrapper}>
          <div className={`ag-theme-alpine ${styles.grid}`}>
            <AgGridReact<User>
              ref={gridRef}
              rowData={rowData}
              columnDefs={columnDefs}
              pagination
              paginationPageSize={10}
              domLayout="autoHeight"
              onGridReady={(params) => {
                params.api.sizeColumnsToFit();
                setGridReady(true);
              }}
              getRowId={(params) => params.data.id}
              suppressCellFocus={true}
              overlayNoRowsTemplate="No users found"
              onFirstDataRendered={(params) => params.api.sizeColumnsToFit()}
              rowClass={styles.row}
              headerHeight={48}
              rowHeight={48}
              modules={[AllCommunityModule]}
            />
          </div>
        </div>
      </Card>

      <UserFormModal refetchUsers={refetch} />
      <UserDeleteModal refetchUsers={refetch} />
    </div>
  );
};
