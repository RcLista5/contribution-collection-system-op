import { TablePagination } from '@mui/material';
import React from 'react';

export interface IPaginationState {
  pageIndex: number;
  pageSize: number;
}

interface ICustomTablePaginationProps {
  count: number;
  pagination: IPaginationState;
  setPagination: React.Dispatch<React.SetStateAction<IPaginationState>>;
  rowsPerPageOptions?: number[];
}

export const CustomTablePagination: React.FC<ICustomTablePaginationProps> = ({
  count,
  pagination,
  setPagination,
  rowsPerPageOptions = [5, 10, 20, 50, 100],
}) => {
  const LabelDisplayedRows = ({ from, to, count }: { from: number; to: number; count: number }) => {
    let total = count.toString();
    if (count === -1) {
      total = `más de ${to}`;
    }
    return from + '–' + to + ' de ' + total;
  };

  const LabelRowsPerPage = 'Filas por página:';

  const handlePageChange = (_: unknown, newPage: number) => {
    setPagination((prev) => ({ ...prev, pageIndex: newPage }));
  };

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPagination((prev) => ({
      ...prev,
      pageSize: parseInt(event.target.value, 10),
      pageIndex: 0,
    }));
  };

  return (
    <TablePagination
      rowsPerPageOptions={rowsPerPageOptions}
      component="div"
      count={count}
      rowsPerPage={pagination.pageSize}
      page={pagination.pageIndex}
      onPageChange={handlePageChange}
      onRowsPerPageChange={handleRowsPerPageChange}
      labelRowsPerPage={LabelRowsPerPage}
      labelDisplayedRows={LabelDisplayedRows}
    />
  );
};
