import { Metadata } from "next";
import { LegalDocument } from "@/components/shared/legal-document";

export const metadata: Metadata = {
  title: "Privacy Policy | 34cats",
  description: "What personal data the 34cats apps collect, why, and who it is shared with.",
};

const Email = () => <a href="mailto:34cats.dev@gmail.com">34cats.dev@gmail.com</a>;

// The one privacy policy for every 34cats app; each app links here. Update the
// "What each app handles" list before an app starts collecting or sharing more.
export default function PrivacyPolicyPage() {
  return (
    <LegalDocument title="Privacy Policy">
      <div>
        <section>
          <p>
            <strong>Last updated:</strong> 1 January 2027
          </p>
          <p>
            This policy covers every 34cats app: apps.34cats.com, 34cats credits, Resumeow,
            Flashcats, Tuxedo, Stray and pawdf. It explains what personal data they collect, why,
            and who it is shared with.
          </p>
          <p>
            34cats is operated by Sean Hardjanto, an individual based in Singapore (&quot;we&quot;,
            &quot;us&quot;), who is responsible for this data and is the data protection contact
            (Data Protection Officer). For any privacy question, request or complaint, email{" "}
            <Email />.
          </p>
        </section>

        <section>
          <h2>1. One account across the apps</h2>
          <p>
            The apps that have a sign-in share one 34cats account and one credit balance. When you
            sign in to one of them with Google, the same account is used in the others.
          </p>
        </section>

        <section>
          <h2>2. What we collect in every app</h2>
          <ul>
            <li>
              <strong>Account details.</strong> When you sign in with Google we receive your name,
              email address, profile picture and Google account identifier. We never receive your
              Google password.
            </li>
            <li>
              <strong>Credit records.</strong> Every credit added to or spent from your balance: the
              amount, the reason, the time and a reference.
            </li>
            <li>
              <strong>Technical data.</strong> Our hosting and database providers log IP addresses,
              browser type and request times.
            </li>
            <li>
              <strong>Messages.</strong> Anything you send us by email or LinkedIn. If you claim free
              credits, this includes your LinkedIn profile and the account email you give us.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. What each app handles</h2>
          <ul>
            <li>
              <strong>34cats credits.</strong> Stripe sells credit packs through its Link service, and
              collects and processes your payment and billing details under its own privacy policy. We receive
              the checkout reference, amount, currency, payment status and the email used at
              checkout. We never see or store your full card number.
            </li>
            <li>
              <strong>Resumeow.</strong> The resumes and profile you create or import, which can
              include your contact details, education, work history and skills; job descriptions and
              notes you add; and your AI chats and edit history. When you use an AI feature, the
              content it needs is sent to OpenRouter and the AI model provider it selects. This
              includes imported PDFs and LinkedIn profile links. To make a PDF, your resume is sent
              to LaTeX.Online.
            </li>
            <li>
              <strong>Flashcats.</strong> Your decks, cards, study preferences and AI chats. When you
              use the AI assistant, your message, the deck and any photos you attach are sent to
              OpenRouter and the AI model provider it selects. We do not store the photos. A deck you
              make public can be seen by anyone.
            </li>
            <li>
              <strong>Tuxedo.</strong> Your boards and notes. They stay in your browser unless you
              sign in, in which case they are saved to your account.
            </li>
            <li>
              <strong>Stray.</strong> Your trips, places, itineraries and the booking details you
              enter, plus access tokens you create for your own AI agents, which can read or change
              your trips. Your browser contacts Photon and Nominatim (OpenStreetMap) for place
              searches, OpenFreeMap for maps and Wikimedia Commons for place photos. They receive
              your IP address and the search, map area or place location involved. If you paste a
              Google Maps link we may ask Google to resolve it, and opening a place or directions in
              Google Maps sends the location to Google.
            </li>
            <li>
              <strong>pawdf.</strong> There is no account. Your PDFs are processed in your browser
              and are not uploaded to us.
            </li>
          </ul>
          <p>
            Please do not put sensitive information, such as identity card numbers, passwords or
            health details, in resumes, notes, trips or AI chats.
          </p>
        </section>

        <section>
          <h2>4. Cookies and browser storage</h2>
          <p>
            We use cookies only to keep you signed in and return you to the right page. We also use
            your browser&apos;s storage for things like your theme, drafts and unsaved work. We do not
            use advertising or analytics cookies. Stripe sets its own cookies on its checkout page for
            security and fraud prevention.
          </p>
        </section>

        <section>
          <h2>5. Why we use your data</h2>
          <ul>
            <li>To run the apps and your account, and save your work.</li>
            <li>To provide the AI features you ask for.</li>
            <li>
              To take payments, deliver credits and keep the purchase records we need for accounting
              and tax.
            </li>
            <li>
              To prevent, detect and investigate fraud, payment disputes, abuse of free credits,
              automated misuse and security incidents. This can include reviewing account activity
              and credit usage, linking accounts that appear to be controlled by the same person, and
              keeping records about accounts we have restricted.
            </li>
            <li>
              To answer support requests and enforce the <a href="/terms-of-service">Terms of Service</a>.
            </li>
            <li>To comply with the law.</li>
          </ul>
        </section>

        <section>
          <h2>6. Who we share it with</h2>
          <p>We do not sell your personal data. We share it only with:</p>
          <ul>
            <li>
              <strong>Service providers</strong> that run the apps for us: Google (sign-in), Supabase
              (database and authentication), Vercel and Cloudflare (hosting and delivery), Stripe
              (payments), OpenRouter and the AI model providers it uses (AI features), and
              LaTeX.Online (PDF creation in Resumeow). Each handles data under its own terms.
            </li>
            <li>
              <strong>Stripe, card networks and banks</strong>, when a payment is disputed or looks
              fraudulent. This includes evidence of the purchase and of how the credits were used.
            </li>
            <li>
              <strong>Authorities or other parties</strong>, when the law requires it or when it is
              needed to investigate fraud or protect our rights or other users.
            </li>
          </ul>
          <p>
            These providers may store and process data in countries other than the one you live in.
          </p>
        </section>

        <section>
          <h2>7. How long we keep it</h2>
          <ul>
            <li>
              Account details and the content you save: until you delete the content or ask us to
              delete your account.
            </li>
            <li>
              Credit and payment records: for as long as we need them for accounting, tax, disputes
              and fraud prevention, normally up to five years after the transaction, even if the
              account is deleted.
            </li>
            <li>Technical logs: for a short period set by our providers.</li>
          </ul>
        </section>

        <section>
          <h2>8. Your choices</h2>
          <p>
            You can ask for a copy of your data, ask us to correct it, withdraw your consent, or ask
            us to delete your account by emailing <Email /> from your account email. Because the
            account is shared, deleting it removes your data from every 34cats app and permanently
            removes any remaining credits. We may keep the records described above where the law
            allows or requires it. You may also have the right to complain to the data protection
            authority where you live.
          </p>
        </section>

        <section>
          <h2>9. Security</h2>
          <p>
            We limit who can access data, use reputable providers and never handle card details
            ourselves. No online service can promise perfect security.
          </p>
        </section>

        <section>
          <h2>10. Children</h2>
          <p>
            34cats accounts are not for anyone under 18, and we do not knowingly collect their data.
            If you believe someone under 18 has an account, email us and we will delete it.
          </p>
        </section>

        <section>
          <h2>11. Changes</h2>
          <p>We may update this policy. The date at the top shows the latest version.</p>
        </section>
      </div>
    </LegalDocument>
  );
}
