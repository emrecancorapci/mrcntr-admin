import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import { BareForm, FormContent, FormFooter } from "@/components/form/form";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { NewTag } from "@/types";
import { formSchema } from "../helpers/tag.schema";
import {
  mapTagFormValuesToNewRequestBody,
  type NewTagForm,
} from "../helpers/utils";

export default function AddTag() {
  const { mutate } = useMutation({
    mutationFn: (newTag: NewTag) => api.post("/tags", newTag),
  });
  const form = useForm<NewTagForm>();

  const onSubmit = (newTag: NewTagForm) => {
    mutate(mapTagFormValuesToNewRequestBody(newTag));
  };

  return (
    <BareForm form={form} onSubmit={onSubmit}>
      <FormContent form={form} formSchema={formSchema} oneLineFields />
      <FormFooter>
        <Button type="submit">Submit</Button>
      </FormFooter>
    </BareForm>
  );
}
