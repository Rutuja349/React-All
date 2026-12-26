import React, { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        let response = await fetch(url);
        if (!response.ok) {
          throw new error(response.statusText);
        }
        let result = await response.json();
        setData(result);
        setLoading(false);
      } catch (err) {
        setLoading(false);
        setError(err);
        console.log(err);
      }
    };
    fetchData();
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
