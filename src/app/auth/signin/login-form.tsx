"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { toast } from "sonner";
import Link from "next/link";
import { client } from "@/lib/auth-client";
import GithubAuthButton from "@/components/auth/github";
import GoogleAuthButton from "@/components/auth/google";
import FacebookAuthButton from "@/components/auth/facebook";
import { LoaderCircle } from "../../../../assets";

import { PasswordField } from "@/components/PasswordInput";
import { validateEmail } from "@/lib/validate-email";
import { Input } from "@/components/ui/input";

const SignInSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .transform((val) => val.toLowerCase())
    .refine(validateEmail, {
      message: "Please enter a valid email address",
    }),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignInForm = z.infer<typeof SignInSchema>;

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<SignInForm>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const router = useRouter();

  const handleSubmit = async (data: SignInForm) => {
    setIsLoading(true);

    try {
      await client.signIn.email({
        ...data,
        fetchOptions: {
          onResponse: () => {
            setIsLoading(false);
          },
          onRequest: () => {
            setIsLoading(true);
          },
          onError: (ctx) => {
            toast.error(ctx.error.message);
          },
          onSuccess: async () => {
            router.replace("/");
          },
        },
      });
    } catch (error) {
      console.error("An error occurred during sign-in:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <Form {...form}>
            <form
              className="p-4 sm:p-6"
              onSubmit={form.handleSubmit(handleSubmit)}>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col items-center text-center">
                  <h1 className="text-xl sm:text-2xl font-bold text-muted-foreground">
                    Welcome Back
                  </h1>
                  <p className="text-balance text-muted-foreground">
                    Login to your account
                  </p>
                </div>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          disabled={isLoading}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <PasswordField
                  description={<Link href="/reset">Forgot your password?</Link>}
                />

                <Button
                  type="submit"
                  className="w-full hover:bg-blue-500 hover:text-white"
                  disabled={isLoading}>
                  {isLoading ? (
                    <LoaderCircle className="animate-spin h-4 w-4" />
                  ) : (
                    "Login"
                  )}
                </Button>
                <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                  <span className="relative z-10 bg-background  px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
                {/* social auth */}
                <div className="grid grid-cols-3 gap-4">
                  <GithubAuthButton setIsLoading={setIsLoading} />
                  <GoogleAuthButton setIsLoading={setIsLoading} />{" "}
                  <FacebookAuthButton setIsLoading={setIsLoading} />
                </div>
                <div className="text-center text-sm">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/register"
                    className="underline underline-offset-4">
                    Sign up
                  </Link>
                </div>
              </div>
            </form>
          </Form>

          <div className="relative hidden bg-muted md:block">
            <Image
              src="https://res.cloudinary.com/dipkbpinx/image/upload/v1751137332/tech-tales/cover-images/qfqaw8mowlxahcucceg4.webp"
              alt="Image"
              fill
              className="absolute inset-0 h-full w-full object-cover brightness-[0.8] bg-blend-darken dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
        By clicking continue, you agree to our{" "}
        <Link href="/terms">Terms of Service</Link> and{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </div>
    </div>
  );
}
