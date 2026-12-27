import { useCallback, useEffect, useState } from "react";
import { requestJSON } from "../services/api";

/**
 * Универсальный GET-хук.
 * В source можно передать URL или функцию загрузки из services/api.js.
 */
export default function useFetch(source) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [requestNumber, setRequestNumber] = useState(0);

  const refetch = useCallback(() => {
    setRequestNumber((current) => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const result =
          typeof source === "function"
            ? await source({ signal: controller.signal })
            : await requestJSON(source, { signal: controller.signal });

        if (active) setData(result);
      } catch (requestError) {
        if (requestError.name !== "AbortError" && active) {
          setData(null);
          setError(
            requestError instanceof TypeError
              ? "Не удалось подключиться к API. Проверьте интернет-соединение."
              : requestError.message || "Неизвестная ошибка при загрузке данных."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    if (!source) {
      setData(null);
      setError("Не указан источник данных.");
      setLoading(false);
    } else {
      load();
    }

    return () => {
      active = false;
      controller.abort();
    };
  }, [source, requestNumber]);

  return { data, loading, error, refetch };
}