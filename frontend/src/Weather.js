import { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    setError("");
    setData(null);

    if (!city) {
      setError("Please enter a city");
      return;
    }

    try {
      const res = await fetch(`http://127.0.0.1:5000/weather?city=${city}`);
      const result = await res.json();

      if (res.ok) {
        setData(result);
      } else {
        setError(result.error || "Something went wrong");
      }
    } catch (err) {
      setError("Backend not running or network error");
    }
  };

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", padding: "20px" }}>
      <h1>Weather Dashboard</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", fontSize: "16px", width: "200px" }}
      />

      <button
        onClick={fetchWeather}
        style={{ marginLeft: "10px", padding: "8px 16px", fontSize: "16px" }}
      >
        Get Weather
      </button>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {data && (
        <div style={{ marginTop: "20px" }}>
          <h2>{data.city}</h2>
          <p style={{ fontSize: "18px" }}>{data.temperature}°C</p>
          <p style={{ fontStyle: "italic" }}>{data.description}</p>
          {data.icon && (
            <img
              src={`http://openweathermap.org/img/wn/${data.icon}@2x.png`}
              alt="Weather icon"
            />
          )}
        </div>
      )}
    </div>
  );
}

export default Weather;
