import { EyeIcon, PenIcon, Trash } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";

import { ContextMenuItem } from "@/components/ui/context-menu";
import { DataTable } from "@/components/ui/data-table";
import SortableHeader from "@/components/ui/sortable-header";
import { api } from "@/lib/api";
import type { Tag } from "@/types";

export default function ViewTags() {
  const { isPending, isError, data, error } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => await api.get<Tag[]>("/tags"),
  });

  if (isPending) {
    return <span>Loading...</span>;
  }

  if (isError) {
    return <span>Error: {error.message}</span>;
  }

  return (
    <div className="p-2">
      <DataTable
        columns={columns}
        data={data}
        contextMenuContent={ContextMenu}
      />
    </div>
  );
}

function ContextMenu() {
  return (
    <>
      <ContextMenuItem>
        <HugeiconsIcon icon={EyeIcon} strokeWidth={2} />
        View
      </ContextMenuItem>
      <ContextMenuItem>
        <HugeiconsIcon icon={PenIcon} strokeWidth={2} />
        Edit
      </ContextMenuItem>
      <ContextMenuItem className="text-destructive">
        <HugeiconsIcon icon={Trash} strokeWidth={2} />
        Delete
      </ContextMenuItem>
    </>
  );
}

export const columns: ColumnDef<Tag>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => (
      <SortableHeader isDefault column={column}>
        ID
      </SortableHeader>
    ),
  },
  {
    accessorKey: "title",
    header: ({ column }) => (
      <SortableHeader column={column}>Title</SortableHeader>
    ),
  },
  {
    accessorKey: "slug",
    header: ({ column }) => (
      <SortableHeader column={column}>Slug</SortableHeader>
    ),
  },
  {
    accessorKey: "tag_type",
    header: ({ column }) => (
      <SortableHeader column={column}>Type</SortableHeader>
    ),
  },
  {
    accessorKey: "color",
    header: ({ column }) => (
      <SortableHeader column={column}>Color</SortableHeader>
    ),
  },
  {
    accessorKey: "icon",
    header: ({ column }) => (
      <SortableHeader column={column}>Icon</SortableHeader>
    ),
  },
  {
    accessorKey: "proficiency",
    header: ({ column }) => (
      <SortableHeader column={column}>Proficiency</SortableHeader>
    ),
  },
  {
    accessorKey: "parent_id",
    header: ({ column }) => (
      <SortableHeader column={column}>Parent ID</SortableHeader>
    ),
  },
];
