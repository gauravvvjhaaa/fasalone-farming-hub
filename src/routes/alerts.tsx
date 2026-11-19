import { createFileRoute } from "@tanstack/react-router";
import { WeatherScreen } from "@/screens/weather";
import { pageHead } from "@/features/head";
export const Route = createFileRoute("/alerts")({ head: () => pageHead('Weather alerts', 'Check district warning availability and official IMD weather information.'),  component: Page });
function Page() { return <WeatherScreen mode="alerts"/>; }
