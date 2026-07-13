import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Column, RowData } from "@tanstack/react-table";
import type { ReactNode } from "react";

import { Button } from "./button";

export default function SortableHeader<T extends RowData>({
  column,
  children,
}: {
  column: Column<T>;
  children: ReactNode;
}) {
  return (
    <Button
      variant="ghost"
      onClick={() => {
        column.toggleSorting(column.getIsSorted() === "asc");
      }}
    >
      {children}
      {column.getIsSorted() === "asc" ? (
        <HugeiconsIcon
          icon={ArrowUpIcon}
          strokeWidth={2}
          className="ml-2 h-4 w-4"
          aria-hidden="true"
        />
      ) : column.getIsSorted() === "desc" ? (
        <HugeiconsIcon
          icon={ArrowDownIcon}
          strokeWidth={2}
          className="ml-2 h-4 w-4"
          aria-hidden="true"
        />
      ) : (
        <HugeiconsIcon
          icon={ArrowUpDownIcon}
          strokeWidth={2}
          className="ml-2 h-4 w-4"
          aria-hidden="true"
        />
      )}
    </Button>
  );
}
