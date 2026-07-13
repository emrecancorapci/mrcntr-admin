import { useQuery } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/ui/data-table";
import SortableHeader from "@/components/ui/sortable-header";
import { api } from "@/lib/utils";
import type { Tag } from "@/types";

export default function ViewTags() {
  const { isPending, isError, data, error } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => await api.get<Tag[]>("tags"),
  });

  if (isPending) {
    return <span>Loading...</span>;
  }

  if (isError) {
    return <span>Error: {error.message}</span>;
  }

  return (
    <div className="p-2">
      <DataTable columns={columns} data={data} />
    </div>
  );
}

export const columns: ColumnDef<Tag>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => <SortableHeader column={column}>ID</SortableHeader>,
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
