import { HomeContact } from "@/components/sections/HomeContact";
import { HomeFaq } from "@/components/sections/HomeFaq";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeInsights } from "@/components/sections/HomeInsights";
import { HomeMethod } from "@/components/sections/HomeMethod";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeTestimonial } from "@/components/sections/HomeTestimonial";
import { HomeWork } from "@/components/sections/HomeWork";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeWork />
      <HomeServices />
      <HomeMethod />
      <HomeTestimonial />
      <HomeInsights />
      <HomeFaq />
      <HomeContact />
    </>
  );
}
