// Pictures for the «Казпочта» topic of the Күміс университет guide. They are the author's
// (Гулюм) and carry Russian text, so both languages show them.
import kazpostHelp from "@/assets/kumis/kazpost-help.jpg";
import kazpostInfographic from "@/assets/kumis/kazpost-infographic-color.png";
import kazpostParcel from "@/assets/kumis/kazpost-parcel.jpg";
import kazpostPhrases from "@/assets/kumis/kazpost-phrases.jpg";
import kazpostProtect from "@/assets/kumis/kazpost-protect.jpg";
import kazpostSigns from "@/assets/kumis/kazpost-signs.jpg";

export const kazpostImages = {
  image: kazpostParcel,
  infographic: kazpostInfographic,
  sectionImages: {
    phrases: kazpostPhrases,
    signs: kazpostSigns,
    protect: kazpostProtect,
    ifHappened: kazpostHelp,
  },
};
