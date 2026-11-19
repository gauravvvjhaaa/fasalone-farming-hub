import { createFileRoute } from "@tanstack/react-router";
import { MspScreen } from "@/screens/msp";
import { pageHead } from "@/features/head";
import { mspQuery } from "@/features/queries";
export const Route = createFileRoute("/msp")({ head: () => pageHead('MSP information', 'Find verified official minimum support price information by crop and marketing year.'), loader: async ({ context }) => { await Promise.all([context.queryClient.ensureQueryData(mspQuery())]); }, component: Page });
function Page() { return <MspScreen/>; }
