import { AlertCircle, Home, Heart, Truck, Wrench, KeyRound, LucideIcon } from "lucide-react";

// Import the images
import foreclosureImg from "@/assets/challenges/foreclosure.webp";
import inheritedImg from "@/assets/challenges/inherited.webp";
import relocateImg from "@/assets/challenges/relocate.webp";
import divorceImg from "@/assets/challenges/divorce-meeting.webp";

export interface Situation {
  id: string;
  icon: LucideIcon;
  title: string;
  image: string | null;
  imageAlt: string;
  subtitle: string;
  fullTitle: string;
  stat?: string;
  challenge: string;
  solution: string[];
}

export const situations: Situation[] = [
  {
    id: "foreclosure",
    icon: AlertCircle,
    title: "Facing Foreclosure?",
    image: foreclosureImg,
    imageAlt: "Family stressed about foreclosure",
    subtitle: "Thinking About Selling Before Foreclosure?",
    fullTitle: "Facing Foreclosure or Pre-Foreclosure",
    challenge: `Falling behind on a mortgage is stressful, and the dates can come up fast. Selling the house is one option some homeowners consider. It isn't right for everyone, so it helps to look at all of your choices early.`,
    solution: [
      "Tell us your sale date when we first talk. We can't promise to close before it",
      "Your loan servicer, a HUD-approved housing counselor or an attorney can explain your other options",
      "Your mortgage, liens, back taxes and any costs you agree to pay come out of the sale price at closing",
      "No repairs, staging or open houses"
    ],
  },
  {
    id: "inherited",
    icon: Home,
    title: "Inherited a Property?",
    image: inheritedImg,
    imageAlt: "Family dealing with inherited property complexity",
    subtitle: "Inherited a House You Don't Want?",
    fullTitle: "Inherited Property",
    stat: "Managing an inherited home adds stress during an already difficult time",
    challenge: `Inheriting property can be overwhelming—especially if you live out of state, the home needs repairs, or multiple heirs are involved. Probate delays, estate taxes, and maintenance costs can drain resources fast. You may feel obligated to keep a property you didn't choose, in a location far from where you live.`,
    solution: [
      "We buy inherited houses in any condition—no repairs needed",
      "No need to clean out belongings, stage, or maintain the property",
      "Tell us who inherited the house and where probate stands, and we'll explain the next step",
      "We'll talk through a closing date that fits the estate's timeline",
    ],
  },
  {
    id: "divorce",
    icon: Heart,
    title: "Going Through Divorce?",
    image: divorceImg,
    imageAlt: "Professional meeting about divorce settlement",
    subtitle: "Simplify Your Divorce Settlement",
    fullTitle: "Going Through a Divorce",
    challenge: `Divorce is already stressful without the added complexity of selling a shared home. You may disagree on repairs, pricing, or timeline. Meanwhile, both parties are tied to the property, and every decision requires agreement from someone you may not want to negotiate with.`,
    solution: [
      "A no-obligation cash offer you can review together",
      "We can talk with both of you and your attorneys, so everyone hears the same offer",
      "We'll talk through a closing date that works with your proceedings",
      "No repairs, staging or open houses to agree on"
    ],
  },
  {
    id: "relocate",
    icon: Truck,
    title: "Relocating Quickly?",
    image: relocateImg,
    imageAlt: "Man excited about quick relocation",
    subtitle: "Relocating for Work or Family?",
    fullTitle: "Need to Relocate Quickly",
    challenge: `Whether it's a job transfer, military deployment, or a family emergency, sometimes you need to move fast. Listing a house, keeping it ready for showings and waiting on a buyer can be hard to manage from another city.`,
    solution: [
      "Closing in as few as two weeks, depending on title work",
      "Sell as-is—no repairs, cleaning, or preparation needed",
      "Flexible closing dates to fit your move"
    ],
  },
  {
    id: "repairs",
    icon: Wrench,
    title: "House Needs Major Repairs?",
    image: null,
    imageAlt: "",
    subtitle: "Selling a Home That Needs Work",
    fullTitle: "House Needs Major Repairs?",
    stat: "Repairs can cost thousands and take months to complete",
    challenge: `Whether it's foundation issues, roof damage, electrical problems, or outdated systems, major repairs can be a nightmare. Getting estimates is expensive, contractors take forever, and you still need to find a buyer who will accept a fixer-upper. Meanwhile, you're paying property taxes and insurance on a home you can't sell.`,
    solution: [
      "We buy homes in any condition—no repairs needed",
      "No need for expensive inspections or contractor estimates",
      "Sell as-is and move on without the hassle",
      "Tell us what needs work, and we'll take it into account in our offer"
    ],
  },
  {
    id: "landlord",
    icon: KeyRound,
    title: "Tired Landlord?",
    image: null,
    imageAlt: "",
    subtitle: "Landlord Burnout? We Can Help",
    fullTitle: "Tired Landlord?",
    challenge: `Being a landlord sounds passive, but it's anything but. Bad tenants, late payments, emergency repairs at 2 AM, eviction processes, and constant headaches drain your time and energy. You're trapped with a property that's more trouble than it's worth, but selling traditionally means dealing with tenant issues and a slow sale process.`,
    solution: [
      "We buy rental properties",
      "No need to repair or update the rental first",
      "Tell us about your lease and tenants, and we'll explain how a sale could work"
    ],
  },
];
