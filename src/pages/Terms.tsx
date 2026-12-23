import { Link } from "react-router-dom";
import LegalPage, { LegalSection } from "@/components/common/LegalPage";
import { usePageMeta } from "@/hooks/use-page-meta";
import { EMAIL, PHONE_NUMBER, PHONE_TEL } from "@/lib/business";

const sections: LegalSection[] = [
  {
    heading: "General information only",
    body: <p>This site is not legal, tax, financial or real estate advice. You may consult your own agent, attorney or adviser.</p>,
  },
  {
    heading: "No offer or agreement",
    body: (
      <p>
        Using this site or sending a form does not create a contract, an agency relationship or a
        promise to buy. Only a written agreement signed by both sides does. Closing times on this
        site are estimates and depend on title work and the agreement.
      </p>
    ),
  },
  {
    heading: "How we buy",
    body: (
      <p>
        We may buy a house ourselves, or we may assign our interest in a purchase contract to another
        buyer before closing. If we assign, we may not take title to the house. We act for ourselves,
        not as your real estate agent.
      </p>
    ),
  },
  {
    heading: "Foreclosure",
    body: (
      <p>
        We do not offer foreclosure-relief or loan-modification services, and we cannot promise to
        stop or delay a foreclosure.
      </p>
    ),
  },
  {
    heading: "Google Maps",
    body: (
      <p>
        This site includes Google Maps features and content. Your use of them is subject to the
        current{" "}
        <a href="https://maps.google.com/help/terms_maps/">
          Google Maps/Google Earth Additional Terms of Service
        </a>{" "}
        and the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.
      </p>
    ),
  },
  {
    heading: "Images",
    body: <p>Some images are illustrative and do not show our team, customers or properties.</p>,
  },
  {
    heading: "Your information",
    body: (
      <p>
        Please send accurate information, and only about property you own or have permission to
        discuss. Our <Link to="/privacy">Privacy Notice</Link> explains how we use it.
      </p>
    ),
  },
  {
    heading: "Texts",
    body: (
      <p>
        Texts are optional. Message frequency varies, and message and data rates may apply. Reply
        STOP to opt out.
      </p>
    ),
  },
  {
    heading: "Contact",
    body: (
      <p>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or <a href={PHONE_TEL}>{PHONE_NUMBER}</a>
      </p>
    ),
  },
];

const Terms = () => {
  usePageMeta({
    title: "Terms of Use | Victory Springs Realty Group",
    description: "The terms for using the Victory Springs Realty Group website.",
  });
  return <LegalPage title="Terms of Use" updated="December 23, 2026" sections={sections} />;
};

export default Terms;
