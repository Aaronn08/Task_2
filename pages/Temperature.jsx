import { useState, useEffect } from "react";
import axios from "axios";

export default function Temperature() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://aaron08.pythonanywhere.com/temperature")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching temperature:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading temperature...</p>;

  return (
    <div>
      <h1>Current Temperature</h1>
      {data ? (
        <p>
          {data.temperature}°{data.unit} <br />
          <small>Last update: {data.timestamp}</small>
        </p>
      ) : (
        <p>Failed to load data.</p>
      )}
    </div>
  );
}
