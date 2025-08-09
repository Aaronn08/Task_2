import { useState, useEffect } from "react";

export default function Temperature() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://aaron08.pythonanywhere.com/temperature") 
      .then((res) => res.json())
      .then((result) => {
        setData(result);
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
