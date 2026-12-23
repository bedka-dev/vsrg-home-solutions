import LegalPage, { LegalSection } from "@/components/common/LegalPage";
import { usePageMeta } from "@/hooks/use-page-meta";
import { EMAIL } from "@/lib/business";

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: <p>Victory Springs Realty Group runs this website.</p>,
  },
  {
    heading: "What we collect",
    body: (
      <p>
        We collect what you put in our form: your name, phone number, email, property address and
        message, and whether you agreed to texts. The companies that host this site may also keep
        technical records, such as your IP address and browser type.
      </p>
    ),
  },
  {
    heading: "How we use it",
    body: (
      <p>
        We use it to respond to you, discuss your property, consider an offer, run the site and send
        texts if you agreed to them.
      </p>
    ),
  },
  {
    heading: "Who may receive it",
    body: (
      <p>
        We may share your information with companies that help us run the site and our business. If
        you talk with us about a sale, we may also share property and contact details with others
        involved in it, such as a title company, a business partner or a possible buyer. We may share
        information when the law requires it.
      </p>
    ),
  },
  {
    heading: "Google Maps",
    body: (
      <p>
        This site uses Google Maps for maps and address suggestions. What you type in an address
        field, and technical data such as your IP address, may go to Google under the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>. Google may use its
        own cookies or similar tools when its maps load.
      </p>
    ),
  },
  {
    heading: "Your choices",
    body: (
      <p>
        Reply STOP to end texts. To ask about, correct or delete the information you sent us, email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    ),
  },
  {
    heading: "Changes",
    body: <p>If this notice changes, we will post the new version here with a new date.</p>,
  },
];

const Privacy = () => {
  usePageMeta({
    title: "Privacy Notice | Victory Springs Realty Group",
    description: "What information this website collects, how we use it and the choices you have.",
  });
  return <LegalPage title="Privacy Notice" updated="December 23, 2026" sections={sections} />;
};

export default Privacy;
