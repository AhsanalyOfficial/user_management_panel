import React from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

interface TableWithFiltersProps<T> {
  rowData: T[];
  columnDefs: any[];
  loading?: boolean;
}

export const TableWithFilters = <T,>({ rowData, columnDefs, loading }: TableWithFiltersProps<T>) => {
  return (
    <div className="ag-theme-alpine" style={{ width: '100%', height: '100%' }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        pagination
        paginationPageSize={10}
        domLayout="autoHeight"
        loading={loading}
      />
    </div>
  );
};