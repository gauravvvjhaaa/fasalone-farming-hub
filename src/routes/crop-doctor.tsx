import { createFileRoute } from "@tanstack/react-router";
import { DoctorScreen } from "@/screens/doctor";
import { pageHead } from "@/features/head";
export const Route = createFileRoute("/crop-doctor")({ head: () => pageHead('AI Crop Doctor', 'Choose wheat, paddy or mustard and upload a crop photo with clear prototype safety limits.'),  component: Page });
function Page() { return <DoctorScreen/>; }
