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

## Credits

- Weather data: **Source: MeteoSwiss**
- Weather icons: [Material Design Icons](https://pictogrammers.com/library/mdi/) (Pictogrammers), Apache License 2.0
- Mapping of symbol codes: based on [homeassistant-meteoswiss](https://github.com/Rudd-O/homeassistant-meteoswiss)

This is an independent, unofficial plugin. It is not affiliated with or endorsed by MeteoSwiss.
