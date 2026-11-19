import { createFileRoute } from "@tanstack/react-router";
import { WeatherScreen } from "@/screens/weather";
import { pageHead } from "@/features/head";
export const Route = createFileRoute("/rainfall")({
  head: () => pageHead("Rainfall forecast", "District rainfall outlook with forecast dates and limitations."),
  component: Page,
});
function Page() { return <WeatherScreen mode="rainfall"/>; }
