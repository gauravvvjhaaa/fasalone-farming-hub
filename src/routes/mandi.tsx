import { createFileRoute } from "@tanstack/react-router";
import { MandiScreen } from "@/screens/mandi";
import { pageHead } from "@/features/head";
export const Route = createFileRoute("/mandi")({
  head: () => pageHead("Mandi prices", "Explore reported mandi prices for your chosen district with clear source dates."),
  component: Page,
});
function Page() { return <MandiScreen/>; }
