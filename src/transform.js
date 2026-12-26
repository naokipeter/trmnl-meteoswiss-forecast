// Converts the MeteoSwiss app API response into the format used by the markup:
// { datetime, condition, temperature, templow, precipitation }
// Icon code -> condition, same mapping as the Home Assistant MeteoSwiss integration.
const CONDITIONS = {
  'sunny': [1, 26],
  'partlycloudy': [2, 3, 4],
  'cloudy': [5, 35],
  'fog': [27, 28],
  'rainy': [6, 9, 14, 17, 29, 33],
  'pouring': [20],
  'snowy': [8, 11, 16, 19, 22, 30, 34, 37, 42],
  'snowy-rainy': [7, 10, 15, 18, 21, 31, 39],
  'lightning': [12, 36, 40, 41],
  'lightning-rainy': [13, 23, 24, 25, 32, 38]
};

// Night icons (100 + day icon) that need their own symbol; all others look the same as by day
const NIGHT = { 101: 'clear-night', 102: 'partlycloudy-night', 103: 'partlycloudy-night', 104: 'partlycloudy-night', 126: 'cloudy' };

function conditionFor(...codes) {
  for (const code of codes) {
    if (NIGHT[code]) return NIGHT[code];
    const icon = Number(code) % 100;
    for (const [name, icons] of Object.entries(CONDITIONS)) {
      if (icons.includes(icon)) return name;
    }
  }
  return 'cloudy';
}

function currentFrom(now) {
  if (!now || now.temperature == null) return null;
  const time = new Date(now.time);
  return {
    condition: conditionFor(now.icon, now.iconV2),
    temperature: now.temperature,
    time: isNaN(time) ? '' : time.toLocaleTimeString('en-US', { timeZone: 'Europe/Zurich', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  };
}

async function run(input) {
  const days = Array.isArray(input.forecast) ? input.forecast : [];
  return {
    current: currentFrom(input.currentWeather),
    forecast: days.map((day) => ({
      datetime: day.dayDate,
      condition: conditionFor(day.iconDay, day.iconDayV2),
      temperature: day.temperatureMax,
      templow: day.temperatureMin,
      precipitation: day.precipitation
    }))
  };
}
