"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProfesionalCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const accessToken = urlParams.get("access_token");

    if (accessToken) {
      localStorage.setItem("profesional_access_token", accessToken);
      window.history.replaceState({}, document.title, window.location.pathname);
      router.push("/profesional/dashboard");
    } else {
      router.push("/error?code=no_token");
    }
  }, [router]);

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="text-xl font-semibold">Procesando autenticación...</div>
    </div>
  );
}