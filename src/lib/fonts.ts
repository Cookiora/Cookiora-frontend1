import { Caveat, Lilita_One, Nunito_Sans } from "next/font/google";

const lilitaOne = Lilita_One({
  variable: "--font-lilita-one",
  subsets: ["latin"],
  weight: "400",
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const fontVariables = `${lilitaOne.variable} ${nunitoSans.variable} ${caveat.variable}`;
