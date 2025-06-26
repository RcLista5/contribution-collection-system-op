import { TableSortLabel } from '@mui/material';

export const SortableHeader = ({ column, label }: { column: any; label: string }) => (
  <TableSortLabel
    active={column.getIsSorted() !== false}
    direction={column.getIsSorted() === 'desc' ? 'desc' : 'asc'}
    onClick={column.getToggleSortingHandler()}
  >
    {label}
  </TableSortLabel>
);

const SpecialitiesHeader = ({ column, label }: { column: any; label: string }) => (
  <SortableHeader
    column={column}
    label={label}
  />
);
// const SpecialitiesCell = ({ row }: { row: { original: Specialities } }) => (
//   <IconButton
//     color="primary"
//     onClick={() => handleSpecialitiesToggle(row.original)}
//   >
//     {currentSpecialities?.id === row.original.id ? <ChevronDownIcon /> : <ChevronRightIcon />}
//   </IconButton>
// );

// const ActionsCell = ({ row }: { row: { original: Specialities } }) => (
//   <IconButton
//     color="error"
//     onClick={() => {
//       setItemToDelete(row.original);
//       setDeletePopupOpen(true);
//     }}
//   >
//     <Delete />
//   </IconButton>
// );
