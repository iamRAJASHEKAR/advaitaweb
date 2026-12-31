import toyotaLogo from "../assets/clients/toyota.svg";
import arvindLogo from "../assets/clients/arvind-limited.svg";
import luwaLogo from "../assets/clients/luwa.svg";
import mayonLogo from "../assets/clients/mayon-infrastructures.png";
import foodWhispererLogo from "../assets/clients/food-whisperer.png";
import aumLogo from "../assets/clients/aum-paper-products.png";
import trimurtiLogo from "../assets/clients/trimurti-group.png";
import surekhaLogo from "../assets/clients/surekha-group.png";
import mtrLogo from "../assets/clients/mtr.png";
import mahalaxmiLogo from "../assets/clients/mahalaxmi-safety.png";
import ampOneLogo from "../assets/clients/amp-one.svg";
import snacktasticLogo from "../assets/clients/snacktastic.png";
import oxfordSchoolsLogo from "../assets/clients/oxford-schools.png";
import kdLogisticsLogo from "../assets/clients/kd-logistics.png";
import bhuyantraLogo from "../assets/clients/bhuyantra.jpg";
import mabshcLogo from "../assets/clients/mabshc.png";
import avmLabsLogo from "../assets/clients/avm-labs.png";
import bisonLifeLogo from "../assets/clients/bison-life.png";
import luluLogo from "../assets/clients/lulu.png";

/**
 * Successful clients / companies Advaita has worked with.
 * Logos sourced from each company's public website / client-provided artwork.
 */
export type ClientLogo = {
  id: string;
  name: string;
  /** Optional logo image URL. When omitted, a text wordmark is shown. */
  logo?: string;
  /** When true, show the company name under the logo (helps icon-only marks). */
  showName?: boolean;
  /** Logos designed for dark grounds (white/light artwork). */
  darkPlate?: boolean;
};

export const clients: ClientLogo[] = [
  { id: "mayon-infrastructures", name: "Mayon Infrastructures", logo: mayonLogo },
  { id: "toyota", name: "Toyota", logo: toyotaLogo },
  { id: "food-whisperer", name: "Food Whisperer Private Limited", logo: foodWhispererLogo },
  { id: "luwa-india", name: "Luwa India", logo: luwaLogo },
  { id: "arvind-limited", name: "Arvind Limited", logo: arvindLogo },
  { id: "aum-paper-products", name: "Aum Paper Products", logo: aumLogo },
  { id: "trimurti-group", name: "Trimurti Group", logo: trimurtiLogo },
  { id: "surekha-group", name: "Surekha Group", logo: surekhaLogo, showName: true },
  { id: "mtr", name: "MTR", logo: mtrLogo },
  { id: "mahalaxmi-safety", name: "Mahalaxmi Safety", logo: mahalaxmiLogo },
  { id: "amp-one", name: "Amp One", logo: ampOneLogo },
  { id: "snacktastic", name: "Snacktastic", logo: snacktasticLogo },
  {
    id: "oxford-educational-institutions",
    name: "The Oxford Educational Institutions",
    logo: oxfordSchoolsLogo,
  },
  { id: "kd-logistics", name: "KD Logistics", logo: kdLogisticsLogo },
  { id: "bhuyantra", name: "Bhuyantra", logo: bhuyantraLogo },
  { id: "mabshc", name: "MABSHC", logo: mabshcLogo },
  { id: "avm-labs", name: "AVM Labs", logo: avmLabsLogo },
  { id: "bison-life", name: "Bison Life", logo: bisonLifeLogo },
  { id: "lulu", name: "LuLu", logo: luluLogo },
];
