import {
  Montserrat,
  Plus_Jakarta_Sans,
  Noto_Nastaliq_Urdu,
  Noto_Sans_Arabic,
} from "next/font/google";

export const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-urdu-nastaliq",
  display: "swap",
});

export const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-urdu-ui",
  display: "swap",
});

export const fontVariableClasses = `${montserrat.variable} ${plusJakartaSans.variable} ${notoNastaliqUrdu.variable} ${notoSansArabic.variable}`;
