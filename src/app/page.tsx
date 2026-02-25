export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { getTodayDateString } from "@/lib/dates";

export default function HomePage() {
  redirect(`/day/${getTodayDateString()}`);
}
