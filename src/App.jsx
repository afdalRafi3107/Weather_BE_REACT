import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import axios from "axios";
import { WeatherCard } from "./weatherCard/card";

function App() {
  const [city, setCity] = useState("");

  const [weatherData, setWeatherData] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const api = import.meta.env.VITE_BASE_API;

  const handleClick = async (e) => {
    e.preventDefault();
    if (!city) {
      setError("Please enter a city name");
      return;
    }
    setLoading(true);
    setWeatherData(null);
    setError("");
    console.log("api: ", api);

    try {
      const res = await axios.get(`${api}/weather?city=${city}`);
      setWeatherData(res.data);
    } catch (err) {
      setError(
        err.res?.data?.err || "Failed to fetch weather data. Please try again."
      );
    } finally {
      setLoading(false);
    }
    console.log(city);
    console.log(weatherData);
  };

  return (
    <>
      <div className="min-h-screen flex flex-col items-center p-4 bg-gray-900">
        <div className="w-full max-w-4xl d">
          <h1 className="text-7xl font-bold text-center mb-6 text-white">
            Weather Forecast
          </h1>
          <form className="flex mb-6 bg-amber-600 w-full md:w-fit m-auto">
            <input
              type="text"
              placeholder="Enter City Name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full h-12 lg:w-lg lg:h-14 xl:w-2xl xl:h-16 flex p-3 rounded-l-lg border-0 bg-white hover:bg-blue-200 transition-colors"
            />
            <button
              onClick={handleClick}
              className="bg-blue-600 text-white p-3 rounded-r-lg hover:bg-blue-500 transition-colors"
            >
              Search
            </button>
          </form>

          {/* loading */}

          {loading && <p className="text-white text-center">Loading...</p>}
          {error && (
            <p className="text-red-300 bg-red-900 bg-opacity-50 p-3 rounded-lg text-center">
              {error}
            </p>
          )}
        </div>
        <WeatherCard data={weatherData} />
      </div>
    </>
  );
}

export default App;
