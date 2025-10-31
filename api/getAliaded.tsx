import { useState, useEffect } from "react";
import { Aliaded } from "../types/aliaded";

type UseGetAliadedResponse = {
  loading: boolean;
  result: Aliaded[] | null;
  error: string | null;
};

export function useGetAliaded(): UseGetAliadedResponse {
  const url = `${import.meta.env.VITE_BACKND_URL}/api/articles?populate=*`;

  const [result, setResult] = useState<Aliaded[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    (async () => {
      try {
        setLoading(true);
        setError(null); // Limpiar errores previos

        const res = await fetch(url, { signal });

        if (!res.ok) {
          throw new Error(`Error: ${res.status} ${res.statusText}`);
        }

        const json = await res.json();
        setResult(json.data);
      } catch (err: any) {
        if (err.name === 'AbortError') {
          console.log("Solicitud cancelada");
        } else {
          setError(err.message || "Ocurrió un error inesperado");
        }
      } finally {
        setLoading(false);
      }
    })();

    // Limpiar cuando el componente se desmonte
    return () => controller.abort();
  }, [url]);

  return { loading, result, error };
}