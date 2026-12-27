// Converts the MeteoSwiss app API response into the format used by the markup:
// { datetime, condition, temperature, templow, precipitation }

// MeteoSwiss symbol number -> condition (= icon in the weather_icon template).
// Official list: https://www.meteoswiss.admin.ch/weather/weather-and-climate-from-a-to-z/weather-symbols.html
// Night symbols are the day number + 100. Unknown numbers are shown as "cloudy".
const CONDITIONS = {
  1: 'sunny',             // sunny
  2: 'partlycloudy',      // mostly sunny
  3: 'partlycloudy',      // partly sunny
  4: 'partlycloudy',      // changing clouds
  5: 'cloudy',            // overcast
  6: 'rainy',             // sunny spells, a few rain showers
  7: 'snowy-rainy',       // sunny spells, a few rain or snow showers
  8: 'snowy',             // sunny spells, a few snow showers
  9: 'rainy',             // cloudy, some rain showers
  10: 'snowy-rainy',      // cloudy, some rain or snow showers
  11: 'snowy',            // cloudy, some snow showers
  12: 'lightning',        // sunny spells, slight risk of thunderstorms
  13: 'lightning-rainy',  // sunny spells, thunderstorms with rain
  14: 'rainy',            // very cloudy, light rain
  15: 'snowy-rainy',      // very cloudy, light snow or rain
  16: 'snowy',            // very cloudy, light snow
  17: 'rainy',            // very cloudy, rain at times
  18: 'snowy-rainy',      // very cloudy, snow or rain at times
  19: 'snowy',            // very cloudy, snow at times
  20: 'pouring',          // very cloudy, persistent rain
  21: 'snowy-rainy',      // very cloudy, persistent rain or snow
  22: 'snowy',            // very cloudy, persistent snow
  23: 'lightning-rainy',  // very cloudy, slight risk of thunderstorms, rain
  24: 'lightning-rainy',  // very cloudy, thunderstorms with rain
  25: 'lightning-rainy',  // very cloudy, heavy thunderstorms with rain
  26: 'sunny',            // high clouds
  27: 'fog',              // high fog
  28: 'fog',              // fog
  29: 'rainy',            // light clouds, a few rain showers
  30: 'snowy',            // light clouds, light snowfall
  31: 'snowy-rainy',      // partly sunny, some snow or rain showers
  32: 'rainy',            // partly sunny, some rain showers
  33: 'rainy',            // cloudy, frequent rain showers
  34: 'snowy',            // cloudy, frequent snow showers
  35: 'cloudy',           // overcast and dry
  36: 'lightning-rainy',  // partly sunny, thunderstorms with rain
  37: 'snowy',            // partly sunny, thunderstorms and snow showers
  38: 'lightning-rainy',  // cloudy, thunderstorms and frequent rain showers
  39: 'snowy',            // cloudy, thunderstorms and frequent snow showers
  40: 'lightning',        // very cloudy, slight risk of thunderstorms
  41: 'lightning',        // cloudy, slight risk of thunderstorms
  42: 'snowy'             // very cloudy, thunderstorms and frequent snow showers
};

// Night symbols that look different from the day; all others use the day entry
const NIGHT = {
  101: 'clear-night',         // clear
  102: 'partlycloudy-night',  // light clouds
  103: 'partlycloudy-night',  // partly cloudy
  104: 'partlycloudy-night',  // changing clouds
  126: 'cloudy'               // high clouds
};

function conditionFor(...codes) {
  for (const code of codes) {
    const condition = NIGHT[code] || CONDITIONS[Number(code) % 100];
    if (condition) return condition;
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
