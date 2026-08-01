import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import {
  BareForm,
  FormContent,
  // FormDescription,
  FormFooter,
  // FormHeader,
  type FormSchema,
} from "@/components/form/form";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import type { NewTag } from "@/types";

export default function AddTag() {
  const { mutate } = useMutation({
    mutationFn: (newTag: NewTag) => api.post("/tags", newTag),
  });
  const form = useForm<NewTag>();

  const onSubmit = (newTag: NewTag) => {
    const tag = {
      ...newTag,
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-conversion
      ...(newTag.proficiency && { proficiency: Number(newTag.proficiency) }),
    };
    mutate(tag);
  };

  return (
    <BareForm form={form} onSubmit={onSubmit}>
      {/* <FormHeader>
        <FormDescription>Add new tag</FormDescription>
      </FormHeader> */}
      <FormContent form={form} formSchema={formSchema} />
      <FormFooter>
        <Button type="submit">Submit</Button>
      </FormFooter>
    </BareForm>
  );
}

const formSchema: FormSchema<NewTag> = [
  {
    name: "title",
    label: "Title",
    type: "text",
    placeholder: "Title",
    component: "input",
  },
  {
    name: "slug",
    label: "Slug",
    type: "text",
    placeholder: "slug",
    component: "input",
  },
  {
    name: "color",
    label: "Color",
    type: "text",
    placeholder: "Hex (#ffffff) or Tailwind Color (text-indigo-500)",
    component: "input",
  },
  {
    name: "icon",
    label: "Icon",
    type: "text",
    // TODO
    placeholder: "This is undocumented right now",
    component: "input",
  },
  {
    name: "proficiency",
    label: "Proficiency",
    type: "text",
    placeholder: "0..5",
    component: "input",
  },
  {
    name: "tag_type",
    label: "Type",
    type: "list",
    placeholder: "Select",
    component: "list",
    data: [
      { label: "Language", value: "Language" },
      { label: "Tech", value: "Tech" },
      { label: "Tool", value: "Tool" },
      { label: "Os", value: "Os" },
      { label: "Feature", value: "Feature" },
    ],
  },
];
