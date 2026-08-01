/* eslint-disable @typescript-eslint/no-misused-promises */

import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/stores/auth";

type FormValues = {
  email: string;
  password: string;
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Handle authentication mutation with TanStack Query
  const authMutation = useMutation({
    mutationFn: async (data: FormValues) => {
        await login(data.email, data.password);
    },
    onSuccess: async () => {
      await navigate("/", { replace: true });
    },
  });

  const onSubmit = (data: FormValues) => {
    authMutation.mutate(data);
  };

  const errorMessage =
    authMutation.error instanceof Error
      ? authMutation.error.message
      : authMutation.isError
        ? "Unable to authenticate. Please try again."
        : null;

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="mb-1 text-xs font-medium tracking-widest text-primary">
            MRCN.TR
          </div>
          <CardTitle className="text-2xl">Admin Panel</CardTitle>
          <CardDescription>
            Sign in to manage projects, blog posts, and site content.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="login-form" onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup className="gap-5">
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /\S+@\S+\.\S+/,
                      message: "Please enter a valid email address",
                    },
                  })}
                />
                {errors.email?.message ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.email.message}
                  </p>
                ) : null}
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                {errors.password?.message ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.password.message}
                  </p>
                ) : null}
              </Field>
              {errorMessage ? (
                <p className="text-sm text-destructive" role="alert">
                  {errorMessage}
                </p>
              ) : null}
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            form="login-form"
            className="w-full"
            disabled={authMutation.isPending}
          >
            {authMutation.isPending ? (
              <Spinner data-icon="inline-start" />
            ) : null}
            Sign In
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
