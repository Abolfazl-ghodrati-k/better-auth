import React from "react";
import { GithubIcon } from "../../../assets";
import { Button } from "../ui/button";
import { client } from "@/lib/auth-client";

export default function GithubAuthButton({
  setIsLoading,
}: {
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const handleGithubAuth = async () => {
    setIsLoading?.(true);
    const data = await client.signIn.social({
      provider: "github",
    });
    console.log("Result from signIn:", data);
  };
  return (
    <Button
      type="button"
      variant="secondary"
      title="sign in with github"
      className="cursor-pointer w-full"
      onClick={handleGithubAuth}>
      <GithubIcon className="size-6" />
    </Button>
  );
}
