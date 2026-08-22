import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import { BareForm, FormContent, FormFooter } from "@/components/form/form";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { TagResponse, UpdateTag } from "@/types";
import { formSchema } from "../helpers/tag.schema";
import {
  convertTagResponseToFormValues,
  mapTagFormValuesToUpdateRequestBody,
  type UpdateTagForm
} from "../helpers/utils";

export default function EditTag({
  tag,
  onSuccess,
}: {
  tag: TagResponse;
  onSuccess?: () => void;
}) {
  const { mutate } = useMutation({
    mutationFn: (val: UpdateTag) => api.post(`/tags/${String(tag.id)}`, val),
    onSuccess,
  });
  const form = useForm<UpdateTagForm>({
    values: convertTagResponseToFormValues(tag),
  });

  const onSubmit = (tag: UpdateTagForm) => {
    mutate(mapTagFormValuesToUpdateRequestBody(tag));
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
