import localFont from "next/font/local";
import { Barlow } from "next/font/google";

// United Sans Condensed Bold — display / headlines (all-caps only per brand guide)
export const unitedSans = localFont({
  src: [{ path: "./fonts/UnitedSansCdBd.otf", weight: "700", style: "normal" }],
  variable: "--font-display",
  display: "swap",
});

// Proto Mono — kickers, labels, batch & compound identifiers
export const protoMono = localFont({
  src: [
    { path: "./fonts/ProtoMono-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/ProtoMono-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/ProtoMono-SemiBold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

// DIN is specified for body copy but not supplied in the brand packet.
// Barlow is a close, freely-licensed grotesque substitute. Swap when DIN is provided.
export const body = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});
