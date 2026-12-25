import type { Metadata } from "next";
import { HomeGuide } from "@/components/home-guide";
import { MapHome } from "@/components/map-home";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <MapHome />
      <HomeGuide />
    </>
  );
}
