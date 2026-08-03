import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  type Row,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
  RowRenderer = TableRowBasic,
}: DataTableProps<TData, TValue> & {
  RowRenderer?: ({ row }: { row: Row<TData> }) => React.ReactNode;
}) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
    },
  });

  return (
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  <RowRenderer row={row} />
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
  );
}

export function TableRowBasic<TData>({ row }: { row: Row<TData> }) {
  return (
    <>
      {row.getAllCells().map((cell) => (
        <TableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </>
  );
}

export function createTableRow<TData>(
  MenuContent: ({
    row,
  }: {
    row: Row<TData>;
  }) => React.ReactNode | React.ReactElement | React.JSX.Element,
) {
  return ({ row }: { row: Row<TData> }) => (
    <ContextMenu>
      {row.getAllCells().map((cell) => (
        <TableCell key={cell.id}>
          <ContextMenuTrigger className="align-middle whitespace-nowrap">
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </ContextMenuTrigger>
        </TableCell>
      ))}
      <ContextMenuContent>
        <MenuContent row={row} />
      </ContextMenuContent>
    </ContextMenu>
  );
}
