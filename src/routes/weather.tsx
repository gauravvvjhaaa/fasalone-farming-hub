import { createFileRoute } from "@tanstack/react-router";
import { WeatherScreen } from "@/screens/weather";
import { pageHead } from "@/features/head";
export const Route = createFileRoute("/weather")({
  head: () => pageHead("District weather", "View district weather and forecast data with source and date labels."),
  component: Page,
});
function Page() { return <WeatherScreen/>; }
