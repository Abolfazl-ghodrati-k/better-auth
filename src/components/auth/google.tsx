import React from "react";
import { GoogleIcon } from "../../../assets";
import { Button } from "../ui/button";
import { client } from "@/lib/auth-client";

export default function GoogleAuthButton({
  setIsLoading,
}: {
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const handleGoogleAuth = async () => {
    setIsLoading?.(true);
    const data = await client.signIn.social({
      provider: "google",
    });
    console.log("Result from signIn:", data);
  };
  return (
    <Button
      type="button"
      variant="secondary"
      title="sign in with google"
      className="cursor-pointer w-full"
      onClick={handleGoogleAuth}>
      <GoogleIcon />
    </Button>
  );
}
