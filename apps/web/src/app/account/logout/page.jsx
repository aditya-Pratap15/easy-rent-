import useAuth from "@/utils/useAuth";
import { useEffect } from "react";

function LogoutPage() {
  const { signOut } = useAuth();

  useEffect(() => {
    signOut({
      callbackUrl: "/",
      redirect: true,
    });
  }, [signOut]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F9FAFB] p-4 font-inter">
      <div className="text-center">
        <h1 className="text-xl font-semibold text-[#111827]">
          Signing you out...
        </h1>
        <p className="mt-2 text-sm text-[#6B7280]">
          Please wait while we secure your account.
        </p>
      </div>
    </div>
  );
}

export default LogoutPage;
