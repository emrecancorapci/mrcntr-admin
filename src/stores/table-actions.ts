import { create } from "zustand";

interface TableContextMenuStore {
  id: number | undefined;
  deletePath: string | undefined;
  dialogTitle: string | undefined;
  dialogDescription: string | undefined;
  dialogSubmit: string;
  openDeleteDialog: (
    id: number,
    path: string,
    title: string,
    description: string | undefined,
    submit: string,
  ) => void;
  clear: () => void;
}

export const useTableContextMenuStore = create<TableContextMenuStore>(
  (set) => ({
    id: undefined,
    deletePath: undefined,
    dialogTitle: undefined,
    dialogDescription: undefined,
    dialogSubmit: "Delete",
    openDeleteDialog: (id, path, title, description, submit) => {
      set({
        id: id,
        deletePath: path,
        dialogTitle: title,
        dialogDescription: description,
        dialogSubmit: submit,
      });
    },
    clear: () => {
      set({
        id: undefined,
        deletePath: undefined,
        dialogTitle: undefined,
        dialogDescription: undefined,
        dialogSubmit: "Delete",
      });
    },
  }),
);
