import { create } from "zustand";

interface TableDeleteActionStore {
  actionPath: string | undefined;
  deleteId: number | undefined;
  dialogTitle: string | undefined;
  dialogDescription: string | undefined;
  requestDelete: (
    id: number,
    path: string,
    name?: string,
    description?: string,
  ) => void;
  clearDelete: () => void;
}

export const useTableDeleteActionStore = create<TableDeleteActionStore>(
  (set) => ({
    actionPath: undefined,
    deleteId: undefined,
    dialogTitle: undefined,
    dialogDescription: undefined,
    requestDelete: (id, path, name, description) => {
      set({
        deleteId: id,
        actionPath: path,
        dialogTitle: name,
        dialogDescription: description,
      });
    },
    clearDelete: () => {
      set({
        deleteId: undefined,
        actionPath: undefined,
        dialogTitle: undefined,
        dialogDescription: undefined,
      });
    },
  }),
);
