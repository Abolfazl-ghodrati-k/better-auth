import React from "react";
import { Button } from "../ui/button";
import { client } from "@/lib/auth-client";
import { MetaIcon } from "../../../assets";

export default function FacebookAuthButton({
  setIsLoading,
}: {
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const handleAuth = async () => {
    setIsLoading?.(true);
    const data = await client.signIn.social({
      provider: "facebook",
    });
    console.log("Result from signIn:", data);
  };
  return (
    <Button
      type="button"
      variant="secondary"
      title="sign in with facebook"
      className="cursor-pointer w-full"
      onClick={handleAuth}>
      <MetaIcon className="size-6" />
    </Button>
  );
}
