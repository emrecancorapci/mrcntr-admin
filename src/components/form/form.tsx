import {
  Controller,
  type ControllerRenderProps,
  type FieldValues,
  type Path,
  type useForm,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "../ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export function BareForm<T extends FieldValues>({
  children,
  className = "p-0 m-0",
  form,
  onSubmit,
}: {
  children: React.ReactNode;
  className?: string;
  form: ReturnType<typeof useForm<T>>;
  onSubmit: (data: T) => void;
}) {
  return (
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    <form className={className} onSubmit={form.handleSubmit(onSubmit)}>
      {children}
    </form>
  );
}

export function FormContent<T extends FieldValues>({
  form,
  formSchema,
  oneLineFields,
  overflow,
  twoColumns,
}: {
  form: ReturnType<typeof useForm<T>>;
  formSchema: FormSchema<T>;
  overflow?: boolean;
  oneLineFields?: boolean;
  twoColumns?: boolean;
}) {
  return (
    <CardContent>
      <div
        className={`px-4 pb-4 ${overflow ? "max-h-120 overflow-y-auto" : ""}`}
      >
        <FieldGroup
          className={`grid ${oneLineFields ? "gap-3" : "gap-4"} ${twoColumns ? "md:grid-cols-1 lg:grid-cols-2" : ""}`}
        >
          {formSchema.map((formObject) => (
            <Controller
              key={formObject.name}
              control={form.control}
              name={formObject.name}
              render={({ field }) => (
                <Field
                  className={`grid ${oneLineFields ? "grid-cols-4" : "grid-cols-1"}`}
                >
                  <FieldLabel htmlFor={formObject.name} className="col-span-1">
                    {formObject.label}
                  </FieldLabel>
                  <FieldRenderer
                    schemaItem={formObject}
                    field={field}
                    oneLineFields={oneLineFields ?? false}
                  />
                  {formObject.description && (
                    <FieldDescription>
                      {formObject.description}
                    </FieldDescription>
                  )}
                </Field>
              )}
            />
          ))}
        </FieldGroup>
      </div>
    </CardContent>
  );
}

export function FormHeader({ children }: { children: React.ReactNode }) {
  return <CardHeader>{children}</CardHeader>;
}

export function FormTitle({ children }: { children: React.ReactNode }) {
  return <CardTitle>{children}</CardTitle>;
}
export function FormDescription({ children }: { children: React.ReactNode }) {
  return <CardDescription>{children}</CardDescription>;
}

export function FormFooter({
  children,
  className = "justify-end",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <CardFooter className={className}>{children}</CardFooter>;
}

function FieldRenderer<T extends FieldValues>({
  schemaItem,
  field,
  oneLineFields,
}: {
  schemaItem: BasicFormObject<T>;
  field: ControllerRenderProps<T, Path<T>>;
  oneLineFields: boolean;
}) {
  switch (schemaItem.component) {
    case "input":
      return (
        <Input
          {...field}
          id={schemaItem.name}
          className={oneLineFields ? "col-span-3" : "col-span-1"}
          type={schemaItem.type}
          value={field.value}
          placeholder={
            "placeholder" in schemaItem ? schemaItem.placeholder : undefined
          }
        />
      );

    case "textarea":
      return (
        <Textarea
          {...field}
          id={schemaItem.name}
          className={oneLineFields ? "col-span-3" : "col-span-1"}
          value={field.value ?? ""}
          placeholder={
            "placeholder" in schemaItem ? schemaItem.placeholder : undefined
          }
        />
      );

    case "switch":
      return (
        <Switch
          id={schemaItem.name}
          className={oneLineFields ? "col-span-3" : "col-span-1"}
          checked={Boolean(field.value)}
          onCheckedChange={field.onChange}
        />
      );

    case "list":
      if ("data" in schemaItem)
        return (
          <Select
            value={typeof field.value === "string" ? field.value : undefined}
            onValueChange={field.onChange}
          >
            <SelectTrigger
              id={schemaItem.name}
              className={oneLineFields ? "col-span-3" : "col-span-1"}
            >
              <SelectValue placeholder={schemaItem.placeholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {schemaItem.data.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        );

      return <p>UNKNOWN COMPONENT USED!</p>;
  }
}

export type FormSchema<T> = BasicFormObject<T>[];

export type BasicFormObject<T> =
  | BasicStringObject<T>
  | TextareaObject<T>
  | BasicSwitchObject<T>
  | BasicListObject<T>;

type BasicFormBaseObject<T> = {
  name: Path<T>;
  label: string;
  description?: string;
};

type BasicStringObject<T> = BasicFormBaseObject<T> & {
  type: "text" | "password";
  placeholder?: string;
  component: "input";
};

type TextareaObject<T> = BasicFormBaseObject<T> & {
  type: "text" | "password";
  placeholder?: string;
  component: "textarea";
};

type BasicSwitchObject<T> = BasicFormBaseObject<T> & {
  type: "switch";
  component: "switch";
};

type BasicListObject<T> = BasicFormBaseObject<T> & {
  type: "list";
  component: "list";
  placeholder?: string;
  data: ListData[];
};

type ListData = { label: number | string; value: string };
