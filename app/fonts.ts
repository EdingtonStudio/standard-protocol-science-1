import localFont from "next/font/local";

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
// Barlow is a close, freely-licensed grotesque substitute, self-hosted (no runtime
// Google Fonts fetch — keeps builds hermetic). Swap when DIN is provided.
export const body = localFont({
  src: [
    { path: "./fonts/Barlow-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/Barlow-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Barlow-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Barlow-SemiBold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});
