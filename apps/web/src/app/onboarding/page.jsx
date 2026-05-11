import { useState, useEffect } from "react";
import useUser from "@/utils/useUser";

export default function OnboardingPage() {
  const { data: user, loading: userLoading } = useUser();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userLoading && user) {
      handleOnboarding();
    }
  }, [user, userLoading]);

  const handleOnboarding = async () => {
    setLoading(true);
    const role =
      typeof window !== "undefined"
        ? localStorage.getItem("pendingRole") || "renter"
        : "renter";
    const name =
      typeof window !== "undefined"
        ? localStorage.getItem("pendingName") || user?.name
        : user?.name;

    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, name }),
      });

      if (res.ok) {
        if (typeof window !== "undefined") {
          localStorage.removeItem("pendingRole");
          localStorage.removeItem("pendingName");
          window.location.href = role === "vendor" ? "/vendor/dashboard" : "/";
        }
      }
    } catch (err) {
      console.error("Onboarding failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F9FAFB] p-4 font-inter">
      <div className="text-center">
        <h1 className="text-xl font-semibold text-[#111827]">
          Setting up your profile...
        </h1>
        <p className="mt-2 text-sm text-[#6B7280]">
          Preparing your EasyRent experience.
        </p>
      </div>
    </div>
  );
}
