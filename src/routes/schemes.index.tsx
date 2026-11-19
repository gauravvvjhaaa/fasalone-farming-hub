import { createFileRoute } from "@tanstack/react-router";
import { SchemesScreen } from "@/screens/schemes";
import { pageHead } from "@/features/head";
import { schemesQuery } from "@/features/queries";
export const Route = createFileRoute("/schemes/")({ head: () => pageHead('Farmer schemes', 'Browse central and Haryana agricultural scheme portals and eligibility information.'), loader: async ({ context }) => { await Promise.all([context.queryClient.ensureQueryData(schemesQuery())]); }, component: Page });
function Page() { return <SchemesScreen/>; }
