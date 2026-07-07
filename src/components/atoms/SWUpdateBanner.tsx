"use client";
import { useSWUpdate } from "@/hooks/useSWUpdate";

export function SWUpdateBanner() {
  const { updateAvailable } = useSWUpdate();

  if (!updateAvailable) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-blue-600 text-white text-sm text-center py-2 px-4">
      Nueva versión disponible.{" "}
      <button
        onClick={() => window.location.reload()}
        className="underline font-semibold"
      >
        Actualizar ahora
      </button>
    </div>
  );
}
