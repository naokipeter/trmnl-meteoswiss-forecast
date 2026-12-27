# MeteoSwiss Forecast (MeteoSchweiz) for TRMNL

A clean daily weather forecast for any Swiss post code on your [TRMNL](https://trmnl.com) e-paper display, based on data from MeteoSwiss (MeteoSchweiz, MétéoSuisse, MeteoSvizzera).

![The four layouts: full, half vertical, half horizontal and quadrant](docs/layouts.png)

- Weather, highest and lowest temperature and precipitation for up to 6 days
- Current weather in the half vertical layout, and in the full layout on large screens
- All four layouts, on TRMNL OG and TRMNL X, in landscape and portrait
- German, French, Italian and English
- No account, API key or home server needed

Precipitation is left out in the half horizontal layout, and in the half vertical and quadrant layouts on TRMNL OG in portrait, to keep them easy to read.

## Settings

| Setting | What it does |
|---|---|
| Post code | Swiss post code (4 digits). A few general codes such as 3000 or 1000 have no forecast; use a nearby one, e.g. 3011. |
| Show title bar? | Bar at the bottom with the name MeteoSwiss and the post code |
| Show current weather? | Current temperature and weather symbol |
| Maximum number of forecast days | 1 to 6 |
| Date format | Weekday, date or both |
| Show second line with date? | Date below the weekday (full and half vertical layouts) |
| Language | Deutsch, Français, Italiano, English |

## How it works

TRMNL polls the endpoint behind the MeteoSwiss app:

```
https://app-prod-ws.meteoswiss-app.ch/v1/plzDetail?plz=<post code>00
```

A small serverless script (Node) turns the response into a short list of days and maps the MeteoSwiss symbol codes to weather conditions. The Liquid templates draw the screen.

This endpoint is not documented, so it can change or stop working at any time. MeteoSwiss also publishes its local forecasts as [open data](https://opendatadocs.meteoswiss.ch/e-forecast-data/e4-local-forecast-data), currently as bulk files covering all locations. Moving to an official source for single locations is planned once one is available.

## Weather symbols

MeteoSwiss uses 42 [weather symbols](https://www.meteoswiss.admin.ch/weather/weather-and-climate-from-a-to-z/weather-symbols.html). This plugin groups them into fewer, simpler icons that stay readable on e-paper, so an icon can differ from the one in the MeteoSwiss app.

| Icon | Used for | MeteoSwiss symbols |
|---|---|---|
| Sun | Sunny, high clouds | 1, 26 |
| Sun and cloud | Mostly or partly sunny, changing clouds | 2–4 |
| Cloud | Overcast | 5, 35 |
| Sun behind haze | High fog | 27 |
| Fog | Fog | 28 |
| Sun with rain | Some rain showers | 6, 9, 29, 32 |
| Rain | Light rain, rain at times, frequent showers | 14, 17, 33 |
| Heavy rain | Persistent rain | 20 |
| Sleet | Mixed rain and snow | 7, 10, 15, 18, 21, 31 |
| Sun with snow | Some snow showers | 8, 11, 30 |
| Snow | Light snow, snow at times, frequent showers, also with thunderstorms | 16, 19, 34, 37, 39, 42 |
| Heavy snow | Persistent snow | 22 |
| Sun with lightning | Slight risk of thunderstorms, not fully overcast | 12, 41 |
| Lightning | Slight risk of thunderstorms, very cloudy | 40 |
| Lightning and rain | Thunderstorms with rain | 13, 23–25, 36, 38 |

Night symbols have the same number plus 100. At night, the sun is replaced by a moon (101–104) or left out, and high clouds (126) show as a cloud.

## Credits

- Weather data: **Source: MeteoSwiss**
- Weather icons: [Material Design Icons](https://pictogrammers.com/library/mdi/) (Pictogrammers), Apache License 2.0
- Meaning of the symbol numbers: [MeteoSwiss](https://www.meteoswiss.admin.ch/weather/weather-and-climate-from-a-to-z/weather-symbols.html)

This is an independent, unofficial plugin. It is not affiliated with or endorsed by MeteoSwiss.
