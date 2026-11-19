import { createFileRoute } from "@tanstack/react-router";
import { SchemeDetailScreen } from "@/screens/schemes";
import { schemesQuery } from "@/features/queries";
import { pageHead } from "@/features/head";
export const Route=createFileRoute("/schemes/$id")({head:()=>pageHead("Scheme details","Official farmer scheme information, eligibility and application portal."),loader:({context})=>context.queryClient.ensureQueryData(schemesQuery()),component:Page});
function Page(){const{id}=Route.useParams();return <SchemeDetailScreen id={id}/>;}
