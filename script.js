const btn = document.getElementById('getWeather');
const cityInput = document.getElementById('city');
const results = document.getElementById('results');

async function geocode(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.results || !data.results.length) throw new Error('City not found');
  const { latitude, longitude, name, country } = data.results[0];
  return { latitude, longitude, name, country };
}

async function getWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  const res = await fetch(url);
  const data = await res.json();
  return data.current_weather;
}

btn.addEventListener('click', async () => {
  const city = cityInput.value.trim();
  if (!city) return;
  results.textContent = 'Loading...';
  try {
    const { latitude, longitude, name, country } = await geocode(city);
    const weather = await getWeather(latitude, longitude);
    results.innerHTML = `
      <div><strong>Location:</strong> ${name}, ${country}</div>
      <div><strong>Temperature:</strong> ${weather.temperature} °C</div>
      <div><strong>Wind Speed:</strong> ${weather.windspeed} km/h</div>
      <div><strong>Weather Code:</strong> ${weather.weathercode}</div>
      <div><strong>Time:</strong> ${weather.time}</div>
    `;
  } catch (e) {
    results.textContent = e.message;
  }
});

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') btn.click();
});
