import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSerifTamil";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

const tamil = loadTamil("normal", {
  weights: ["500", "700", "800"],
  subsets: ["tamil", "latin"],
});

const jakarta = loadJakarta("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const jakartaItalic = loadJakarta("italic", {
  weights: ["400", "500"],
  subsets: ["latin"],
});

export const TAMIL_FONT = tamil.fontFamily;
export const SANS_FONT = jakarta.fontFamily;
export const SANS_ITALIC_FONT = jakartaItalic.fontFamily;
