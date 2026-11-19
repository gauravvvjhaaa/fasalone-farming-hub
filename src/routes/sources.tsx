import { createFileRoute } from "@tanstack/react-router";
import { SourcesScreen } from "@/screens/more";
import { pageHead } from "@/features/head";
export const Route = createFileRoute("/sources")({ head: () => pageHead('Data transparency', 'See which FasalOne agricultural data sources are connected or illustrative.'),  component: Page });
function Page() { return <SourcesScreen/>; }
