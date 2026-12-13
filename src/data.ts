import type { LucideIcon } from "lucide-react";
import { AirVent, Snowflake, Zap, Settings2 } from "lucide-react";

export type Service = {
  title: string;
  intro: string;
  details: string[];
  image: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Air Conditioning",
    intro: "Comfortable, efficient climate control for homes, offices and commercial spaces.",
    details: ["New split and inverter installations", "Repairs and fault diagnostics", "Cleaning, servicing and regassing", "Cassette, ducted and ceiling units"],
    image: "https://images.unsplash.com/photo-1631545806609-35d4ae440431?auto=format&fit=crop&w=1200&q=85",
    icon: AirVent,
  },
  {
    title: "Refrigeration",
    intro: "Reliable cooling solutions for food service, retail, hospitality and domestic use.",
    details: ["Cold rooms and freezer rooms", "Display and under-bar fridges", "Ice machines and commercial units", "Refrigeration fault diagnosis and repair"],
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    icon: Snowflake,
  },
  {
    title: "Electrical",
    intro: "Electrical support connected to the safe operation of climate-control equipment.",
    details: ["Equipment connections and isolators", "Electrical fault finding", "Control components and replacements", "Installation-related electrical work"],
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=85",
    icon: Zap,
  },
  {
    title: "Maintenance",
    intro: "Planned care to help equipment operate reliably and identify issues early.",
    details: ["Routine equipment servicing", "Coil and filter cleaning", "Performance and operating checks", "Maintenance planning for businesses"],
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=85",
    icon: Settings2,
  },
];

export const contact = {
  phone: "079 187 0281",
  phoneLink: "+27791870281",
  email: "info@frostbursters.co.za",
  region: "Cape Town, Western Cape",
  whatsapp: "27791870281",
};