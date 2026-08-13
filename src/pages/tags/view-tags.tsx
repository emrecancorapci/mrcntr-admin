import { EyeIcon, PenIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useQuery } from "@tanstack/react-query";

import {
  type AppColumnDef,
  type AppTableRow,
  DataTable,
} from "@/components/table/data-table";
import {
  DeleteDialogWrapper,
  DeleteTrigger,
} from "@/components/table/delete-dialog";
import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";
import type { Tag } from "@/types";

import AddTag from "./components/add-tag";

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
    <div className="grid gap-4 p-2">
      <div className="flex gap-4 items-end">
        <h1 className="text-6xl font-bold">Tags</h1>

        <div className="pb-2">
          <Dialog>
            <DialogTrigger
              render={<Button className="max-w-40">Add New Tag</Button>}
            />
            <DialogContent>
              <DialogHeader>Add New Tag</DialogHeader>
              <AddTag />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <ContextMenu>
        <DeleteDialogWrapper>
          <DataTable
            columns={columns}
            data={data}
            MenuContent={TableContextMenu}
          />
        </DeleteDialogWrapper>
      </ContextMenu>
    </div>
  );
}

function TableContextMenu({ row }: { row: AppTableRow<Tag> }) {
  const id: number = row.getValue("id");
  const name: string = row.getValue("title");

  return (
    <ContextMenuContent>
      <ContextMenuItem>
        <HugeiconsIcon icon={EyeIcon} strokeWidth={2} />
        View
      </ContextMenuItem>
      <ContextMenuItem>
        <HugeiconsIcon icon={PenIcon} strokeWidth={2} />
        Edit
      </ContextMenuItem>
      <ContextMenuSeparator />
      <DeleteTrigger
        id={id}
        path="/tags/"
        title="Delete Tag"
        description={`Are you sure you want to delete tag ${name} (#${String(id)})?`}
      />
    </ContextMenuContent>
  );
}

const columns: AppColumnDef<Tag>[] = [
  {
    accessorKey: "id",
    cell: ({ cell }) => (
      <ContextMenuTrigger className="align-middle whitespace-nowrap">
        {cell.renderValue() as string}
      </ContextMenuTrigger>
    ),
  },
  {
    accessorKey: "title",
    cell: ({ cell }) => (
      <ContextMenuTrigger className="align-middle whitespace-nowrap">
        {cell.renderValue() as string}
      </ContextMenuTrigger>
    ),
  },
  {
    accessorKey: "slug",
  },
  {
    accessorKey: "tag_type",
  },
  {
    accessorKey: "color",
  },
  {
    accessorKey: "icon",
  },
  {
    accessorKey: "proficiency",
  },
  {
    accessorKey: "parent_id",
  },
];
