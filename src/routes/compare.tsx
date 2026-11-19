import { createFileRoute } from "@tanstack/react-router";
import { MandiScreen } from "@/screens/mandi";
import { pageHead } from "@/features/head";
export const Route = createFileRoute("/compare")({
  head: () => pageHead("Compare mandi prices", "Compare reported prices for two to four mandis in your chosen district."),
  component: Page,
});
function Page() { return <MandiScreen comparison/>; }
