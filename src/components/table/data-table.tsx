import {
  type ColumnDef,
  columnFilteringFeature,
  createFilteredRowModel,
  createSortedRowModel,
  flexRender,
  type Row,
  type RowData,
  rowSelectionFeature,
  rowSortingFeature,
  type SortingState,
  type TableFeatures,
  tableFeatures,
  useTable,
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

const features = tableFeatures({
  rowSortingFeature,
  rowSelectionFeature,
  columnFilteringFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
});

type AppTableFeatures = typeof features;

export function DataTable<TData extends RowData>({
  columns,
  data,
  RowRenderer = TableRowBasic,
}: DataTableProps<AppTableFeatures, TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useTable({
    features,
    data,
    columns,
    onSortingChange: setSorting,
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
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export function TableRowBasic<TData extends RowData>({
  row,
}: {
  row: Row<AppTableFeatures, TData>;
}) {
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

export function createTableRow<TData extends RowData>(
  MenuContent: ({
    row,
  }: {
    row: Row<AppTableFeatures, TData>;
  }) => React.ReactNode | React.ReactElement | React.JSX.Element,
) {
  return ({ row }: { row: Parameters<typeof MenuContent>[0]["row"] }) => (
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

export type AppTableRow<TData extends RowData> = Row<AppTableFeatures, TData>;

export type AppColumnDef<TData extends RowData> = ColumnDef<
  AppTableFeatures,
  TData
>;

interface DataTableProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
> {
  columns: ColumnDef<TFeatures, TData>[];
  data: TData[];
  RowRenderer?: RowRendererFn<TFeatures, TData>;
}

type RowRendererFn<TFeatures extends TableFeatures, TData extends RowData> = ({
  row,
}: {
  row: Row<TFeatures, TData>;
}) => React.ReactNode;
