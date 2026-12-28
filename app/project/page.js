"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Board from "@/components/Board";
function Project() {
  return <Board id={useSearchParams().get("id")} />;
}
export default function Page() {
  return <Suspense fallback={<p>Loading…</p>}><Project /></Suspense>;
}
