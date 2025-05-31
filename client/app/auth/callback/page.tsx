"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const accessToken = urlParams.get("access_token");

    if (accessToken) {
      // Almacenar con nombre consistente
      localStorage.setItem("authToken", accessToken);
      
      // Limpiar URL
      window.history.replaceState({}, document.title, window.location.pathname);
      
      router.push("/");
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