import { createFileRoute } from "@tanstack/react-router";
import { HomeScreen } from "@/screens/home";
import { pageHead } from "@/features/head";

export const Route = createFileRoute("/")({
  head: () => pageHead("FasalOne", "Hindi-first farming information and decision support for Haryana."),
  component: Page,
});

function Page() { return <HomeScreen />; }
