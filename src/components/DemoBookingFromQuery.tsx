"use client";

import { useSearchParams } from "next/navigation";
import { DemoBooking } from "./DemoBooking";

export function DemoBookingFromQuery() {
  const sp = useSearchParams();
  return <DemoBooking defaultIndustry={sp.get("industry") ?? ""} sample={sp.get("sample") === "1"} />;
}
