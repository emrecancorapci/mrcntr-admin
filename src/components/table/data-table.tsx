import { useCreateAtom } from "@tanstack/react-store";
import type {
  ColumnDef,
  Row,
  RowData,
  SortingState,
  TableFeatures,
} from "@tanstack/react-table";
import {
  columnFilteringFeature,
  createFilteredRowModel,
  createSortedRowModel,
  flexRender,
  rowSelectionFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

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
import SortButton from "./sort-button";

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
  MenuContent,
}: DataTableProps<AppTableFeatures, TData>) {
  const sortingAtom = useCreateAtom<SortingState>([]);

  const table = useTable({
    features,
    data,
    columns,
    atoms: {
      sorting: sortingAtom,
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
                    <span className="relative -inset-y-0.75 ">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </span>
                    {header.column.getCanSort() && (
                      <SortButton
                        isSorted={header.column.getIsSorted()}
                        onClick={header.column.getToggleSortingHandler()}
                      />
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => {
              const cells = row
                .getAllCells()
                .map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ));

              return MenuContent ? (
                <ContextMenu key={row.id}>
                  <ContextMenuTrigger
                    render={
                      <TableRow
                        data-state={row.getIsSelected() && "selected"}
                      />
                    }
                  >
                    {cells}
                  </ContextMenuTrigger>
                  <ContextMenuContent>
                    <MenuContent row={row} />
                  </ContextMenuContent>
                </ContextMenu>
              ) : (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {cells}
                </TableRow>
              );
            })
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
  MenuContent?: RowRendererFn<TFeatures, TData>;
}

type RowRendererFn<TFeatures extends TableFeatures, TData extends RowData> = ({
  row,
}: {
  row: Row<TFeatures, TData>;
}) => React.ReactNode;
