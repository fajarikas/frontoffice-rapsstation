import localFont from "next/font/local";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const utendo = localFont({
  src: [
    {
      path: "../../public/fonts/utendo/Utendo-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/utendo/Utendo-Semibold.ttf",
      weight: "600",
      style: "semibold",
    },
    {
      path: "../../public/fonts/utendo/Utendo-ExtraBold.ttf",
      weight: "700",
      style: "bold",
    },
    {
      path: "../../public/fonts/utendo/Utendo-ExtraBold.ttf",
      weight: "800",
      style: "extrabold",
    },
  ],
  display: "swap",
  variable: "--font-utendo",
});

export const supercharge = localFont({
  src: [
    {
      path: "../../public/fonts/supercharge/supercharge.ttf",
      weight: "800",
      style: "bold",
    },
  ],
});

export const designer = localFont({
  src: [
    {
      path: "../../public/fonts/designer/Designer.otf",
      weight: "400",
      style: "normal",
    },
  ],
});
