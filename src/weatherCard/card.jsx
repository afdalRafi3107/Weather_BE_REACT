export function WeatherCard({ data }) {
  const iconUrl = `https://openweathermap.org/img/wn/${data?.weather[0].icon}@2x.png`;
  console.log("data card :", data);

  return (
    <>
      {data ? (
        <div className="bg-white rounded-xl shadow-lg p-6 text-white w-full max-w-sm">
          <h2 className="text-3xl font-bold mb-2 text-gray-800">
            {data?.name}
          </h2>
          <div className="flex items-center justify-center">
            <img
              src={iconUrl}
              // alt={data.weather[0].description}
              className="w-24 h-24"
            />
            <div className="text-6xl font-extrabold ml-4 text-gray-600">
              {data?.main.temp}°C
            </div>
          </div>
          <p className="text-center text-xl text-gray-800 capitalize mt-2 mb-4">
            {data?.weather[0].description}
          </p>

          {/* detail */}

          <div className="flex justify-around text-center mt-6">
            <div>
              <p className="font-semibold text-lg text-black">
                {data?.main.humidity}
              </p>
              <p className="text-sm opacity-50 text-black">humidity</p>
            </div>
            <div>
              <p className="font-semibold text-lg text-black">
                {data?.wind.speed}
              </p>
              <p className="text-sm opacity-50 text-black">wind</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full  mt-4 ">
          <div className="text-4xl font-bold text-center text-gray-300 ">
            no city
          </div>
        </div>
      )}
    </>
  );
}
