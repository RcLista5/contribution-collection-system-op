// import { useRouter } from 'next/router';
// import { type FC } from 'react';
// import { Fragment, useState, useCallback, useMemo } from 'react';
// // import { useRouter } from '@/hooks/use-router';
// import { useInfrastructureRoads } from '@/hooks/use-infrastructure-roads';
// import { toast } from 'react-hot-toast';
// import Stack from '@mui/material/Stack';
// import Paper from '@mui/material/Paper';
// import IconButton from '@mui/material/IconButton';
// import Table from '@mui/material/Table';
// import SvgIcon from '@mui/material/SvgIcon';
// import TableBody from '@mui/material/TableBody';
// import TableCell from '@mui/material/TableCell';
// import TableHead from '@mui/material/TableHead';
// import TableRow from '@mui/material/TableRow';
// import TableContainer from '@mui/material/TableContainer';
// import TextField from '@mui/material/TextField';

// import Typography from '@mui/material/Typography';
// import InputAdornment from '@mui/material/InputAdornment';
// import SearchIcon from '@mui/icons-material/Search';

// import {
//   useReactTable,
//   getCoreRowModel,
//   type ColumnDef,
//   flexRender,
//   SortingState,
//   getSortedRowModel,
//   getFilteredRowModel,
//   getPaginationRowModel,
//   PaginationState,
// } from '@tanstack/react-table';
// // import Trash01Icon from '@untitled-ui/icons-react/build/esm/Trash01';
// import Pagination from '@mui/material/Pagination';
// import TablePagination from '@mui/material/TablePagination';

// import { SortableHeader } from 'src/components/list-table/table-elements';
// import { CustomTablePagination } from 'src/components/pagination/table-pagination';
// // import Edit02Icon from '@untitled-ui/icons-react/build/esm/Edit02';
// // import Eye from '@untitled-ui/icons-react/build/esm/Eye';
// // import { DeletePopup } from '@/components/popup/delete-popup';
// // import { SortableHeader } from '@/components/list-table/table-elements';
// // import { CustomTablePagination } from '@/components/pagination/table-pagination';
// // import { paths } from '@/paths';
// // import type { InfrastructureRoadBase, InfrastructureRoadsDetails } from '@/types/infrastructure-roads';
// // import { setInfrastructureRoadData } from '@/slices/infraestructure-roads';

// interface InfrastructureRoadsDetails {
// }

// interface InfrastructureRoadsListTableProps {
//   data?: InfrastructureRoadsDetails[];
//   error: string | null;
//   loading: boolean;
//   onDelete?: () => void;
// }

// export const InfrastructureRoadsListTable: FC<InfrastructureRoadsListTableProps> = ({ data = [], error, loading, onDelete }) => {
//   const router = useRouter();
//   const dispatch = useDispatch();
//   // const { deleteInfrastructureRoad } = useInfrastructureRoads();
//   const [deletePopupOpen, setDeletePopupOpen] = useState(false);
//   const [itemToDelete, setItemToDelete] = useState<InfrastructureRoadsDetails | null>(null);
//   const [sorting, setSorting] = useState<SortingState>([]);
//   const [globalFilter, setGlobalFilter] = useState('');

//   const [pagination, setPagination] = useState<PaginationState>({
//     pageIndex: 0,
//     pageSize: 5,
//   });

//   const columns = useMemo<ColumnDef<any>[]>(
//     () => [
//       {
//         accessorKey: 'id',
//         header: ({ column }) => (
//           <SortableHeader
//             column={column}
//             label="Formulario"
//           />
//         ),
//         cell: ({ row }) => (
//           <Stack
//             alignItems="center"
//             direction="row"
//             spacing={1}
//           >
//             <Stack
//               direction="column"
//               spacing={0.5}
//             >
//               <Typography variant="subtitle2">
//                 {row.original.number || 'Sin nombre'}
//               </Typography>
//               <Typography
//                 variant="body2"
//                 color="text.secondary"
//                 sx={{ textDecoration: 'underline' }}
//               >
//                 {row.original.issue_date}
//               </Typography>
//             </Stack>
//           </Stack>
//         ),
//       },
//       {
//         accessorKey: 'urb_coop_barric_001',
//         header: ({ column }) => (
//           <SortableHeader
//             column={column}
//             label="URB / COOP / BARRIO"
//           />
//         ),
//       },
//       {
//         accessorKey: 'street_avenue_002',
//         header: ({ column }) => (
//           <SortableHeader
//             column={column}
//             label="CALLE / AVENIDA"
//           />
//         ),
//       },
//       {
//         accessorKey: 'from_intersection_003',
//         header: ({ column }) => (
//           <SortableHeader
//             column={column}
//             label="Intersección"

//           />
//         ),
//         cell: ({ row }) => (
//           <Stack
//             alignItems="center"
//             direction="row"
//             spacing={1}
//           >
//             <Stack
//               direction="column"
//               spacing={0.5}
//             >
//               <Typography variant="subtitle2">
//                 {row.original.from_intersection_003}
//               </Typography>
//               <Typography
//                 variant="body2"
//               >
//                 {row.original.to_intersection_003}
//               </Typography>
//             </Stack>
//           </Stack>
//         )
//       },
//       {
//         accessorKey: 'from_coord_latitud_003',
//         header: ({ column }) => (
//           <SortableHeader
//             column={column}
//             label="Intersección"
//           />
//         ),
//         cell: ({ row }) => (
//           <Stack
//             alignItems="center"
//             direction="row"
//             spacing={1}
//           >
//             <Stack
//               direction="column"
//               spacing={0.5}
//             >
//               <Typography variant="subtitle2">
//                 {row.original.from_coord_latitud_003} - {row.original.from_coord_longitud_003}
//               </Typography>
//               <Typography
//                 variant="body2"
//               >
//                 {row.original.to_coord_latitud_003} - {row.original.to_coord_longitud_003}
//               </Typography>
//             </Stack>
//           </Stack>
//         ),
//       },
//       {
//         accessorKey: 'to_abscisa_003',
//         header: ({ column }) => (
//           <SortableHeader
//             column={column}
//             label="abscisa"
//           />
//         ),
//         cell: ({ row }) => (
//           <Stack
//             alignItems="center"
//             direction="row"
//             spacing={1}
//           >
//             <Stack
//               direction="column"
//               spacing={0.5}
//             >
//               <Typography variant="subtitle2">
//                 {row.original.from_abscisa_003}
//               </Typography>
//               <Typography
//                 variant="body2"
//               >
//                 {row.original.to_abscisa_003}
//               </Typography>
//             </Stack>
//           </Stack>
//         ),
//       },
//       {
//         id: 'actions',
//         cell: ({ row }) => (
//           <Stack
//             direction="row"
//             spacing={1}
//           >
//             <IconButton
//               color="primary"
//               onClick={() => {
//                 // router.push(paths.dashboard.revelator.infrastructureRoads.resume);
//               }}
//             >
//               <SvgIcon>
//                 {/* <Eye /> */}
//               </SvgIcon>
//             </IconButton>

//             <IconButton
//               color="primary"
//               onClick={() => {
//                 // router.push(paths.dashboard.revelator.infrastructureRoads.edit);
//               }}
//             >
//               <SvgIcon>
//                 {/* <Edit02Icon /> */}
//               </SvgIcon>
//             </IconButton>
//             <IconButton
//               color="error"
//               onClick={() => {
//                 setItemToDelete(row.original);
//                 setDeletePopupOpen(true);
//               }}
//             >
//               <SvgIcon>
//                 {/* <Trash01Icon /> */}
//               </SvgIcon>
//             </IconButton>
//           </Stack>
//         ),
//       },
//     ],
//     [router]
//   );

//   // const handleDeleteConfirm = useCallback(async () => {
//   //   if (itemToDelete?.id) {
//   //     try {
//   //       await deleteInfrastructureRoad(itemToDelete.id, itemToDelete.user_id);
//   //       onDelete?.()
//   //       toast.success('Categoría eliminada correctamente');
//   //     } catch (err) {
//   //       toast.error('Error al eliminar la categoría');
//   //     } finally {
//   //       setDeletePopupOpen(false);
//   //       setItemToDelete(null);
//   //     }
//   //   }
//   // }, [itemToDelete, deleteInfrastructureRoad]);

//   const table = useReactTable({
//     data,
//     columns,
//     state: {
//       sorting,
//       pagination,
//       globalFilter,
//     },
//     onSortingChange: setSorting,
//     onPaginationChange: setPagination,
//     onGlobalFilterChange: setGlobalFilter,
//     getCoreRowModel: getCoreRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getFilteredRowModel: getFilteredRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     globalFilterFn: 'includesString',
//   });

//   return (
//     <>
//       {error && <p>Error: {error}</p>}
//       <div style={{ margin: '1.5em 1em 1em 1em' }}>
//         <TextField
//           label="Buscar"
//           variant="outlined"
//           fullWidth
//           value={globalFilter}
//           onChange={(e) => setGlobalFilter(e.target.value)}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon />
//               </InputAdornment>
//             ),
//           }}
//           size="small"
//         />
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             {table.getHeaderGroups().map((headerGroup) => (
//               <TableRow key={headerGroup.id}>
//                 {headerGroup.headers.map((header) => (
//                   <TableCell key={header.id}>
//                     {flexRender(header.column.columnDef.header, header.getContext())}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             ))}
//           </TableHead>
//           <TableBody>
//             {table.getRowModel().rows.map((row) => (
//               <Fragment key={row.id}>
//                 <TableRow>
//                   {row.getVisibleCells().map((cell) => (
//                     <TableCell key={cell.id}>
//                       {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                     </TableCell>
//                   ))}
//                 </TableRow>
//               </Fragment>
//             ))}
//           </TableBody>
//         </Table>
//          <TablePagination
//         count={data.length}
//         page={0}
//         rowsPerPage={10}
//         onPageChange={() => {}}
//         onRowsPerPageChange={() => {}}

//       />
//     </TableContainer>

//         <CustomTablePagination
//           count={data.length}
//           pagination={pagination}
//           setPagination={setPagination}
//         />

//          {/* <DeletePopup
//           open={deletePopupOpen}
//           sectionName="Infraestructura y vialidad"
//           itemName={itemToDelete?.number ?? ''}
//           onConfirm={handleDeleteConfirm}
//           onCancel={() => setDeletePopupOpen(false)}
//         />  */}
//     </>
//   );
// };
