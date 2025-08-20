"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "@/components/FormInput";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import { client } from "@/lib/auth-client";
import GithubAuthButton from "@/components/auth/github";
import GoogleAuthButton from "@/components/auth/google";
import FacebookAuthButton from "@/components/auth/facebook";
import { LoaderCircle } from "../../../../assets";

const RegisterSchema = z.object({
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(1, "Name is required"),
});

type RegisterForm = z.infer<typeof RegisterSchema>;

const RegisterPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(RegisterSchema),
  });
  const router = useRouter();

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);

    try {
      await client.signUp.email({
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
      console.error("An error occurred during registration:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen w-full">
      <div className="max-w-md w-full mx-auto p-6 border rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">Sign Up</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormInput
            label="Name"
            name="name"
            type="text"
            register={register}
            errors={errors}
          />
          <FormInput
            label="Email"
            name="email"
            type="email"
            register={register}
            errors={errors}
          />
          <FormInput
            label="Password"
            name="password"
            type="password"
            register={register}
            errors={errors}
          />

          <Button
            type="submit"
            variant="default"
            className="w-full mt-4"
            disabled={isLoading}>
            {isLoading ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              "Register"
            )}
          </Button>
          <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border my-2">
            <span className="relative z-10 bg-background  px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
          {/* Social Logins */}
          <div className="grid grid-cols-3 gap-4">
            <GithubAuthButton setIsLoading={setIsLoading} />
            <GoogleAuthButton setIsLoading={setIsLoading} />{" "}
            <FacebookAuthButton setIsLoading={setIsLoading} />
          </div>
        </form>
        <div className="flex items-center gap-1 text-[.8rem] mt-2 justify-center">
          <p>Already have an account?</p>
          <Link href="/auth/signin" className="text-blue-400">
            Sign in.
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
