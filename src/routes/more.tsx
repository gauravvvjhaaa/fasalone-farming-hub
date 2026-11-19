import { createFileRoute } from "@tanstack/react-router";
import { MoreScreen } from "@/screens/more";
import { pageHead } from "@/features/head";
export const Route = createFileRoute("/more")({ head: () => pageHead('Preferences', 'Manage language and district preferences and learn about FasalOne.'),  component: Page });
function Page() { return <MoreScreen/>; }
