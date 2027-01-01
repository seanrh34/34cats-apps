import { Metadata } from "next";
import { LegalDocument } from "@/components/shared/legal-document";

export const metadata: Metadata = {
  title: "Terms of Service | 34cats",
  description: "The terms that apply to every 34cats app, your account and your credits.",
};

const REFUNDS_URL = "https://credits.34cats.com/refunds";

const RefundPolicy = () => <a href={REFUNDS_URL}>Refund Policy</a>;

// The one set of terms for every 34cats app; each app links here.
export default function TermsOfServicePage() {
  return (
    <LegalDocument title="Terms of Service">
      <div>
        <section>
          <p>
            <strong>Last updated:</strong> 1 January 2027
          </p>
          <p>
            These terms apply to every 34cats app, including apps.34cats.com, 34cats credits,
            Resumeow, Flashcats, Tuxedo, Stray and pawdf, and to the credits you buy or earn and spend
            in them. 34cats is a small independent project operated by Sean Hardjanto, an individual
            based in Singapore (&quot;we&quot;, &quot;us&quot;).
          </p>
          <p>
            By signing in, buying or using credits, or using an app, you agree to these terms, the{" "}
            <RefundPolicy /> and the <a href="/privacy-policy">Privacy Policy</a>. If you do not
            agree, do not use the apps.
          </p>
        </section>

        <section>
          <h2>1. Your account</h2>
          <ul>
            <li>
              You must be at least 18 years old, or the age of legal majority where you live if that
              is higher.
            </li>
            <li>
              You sign in with a Google account. The same account and credit balance are shared by
              the 34cats apps that have a sign-in. You are responsible for everything done through
              your account, including by AI agents or access tokens you set up, and for keeping it
              secure.
            </li>
            <li>
              One person, one account. Do not create or use multiple accounts to obtain extra free
              credits or to get around a restriction.
            </li>
            <li>You can ask us to delete your account by email at any time.</li>
          </ul>
        </section>

        <section>
          <h2>2. Your content</h2>
          <ul>
            <li>
              You keep all rights to what you create or upload, such as resumes, decks, boards and
              trips. You allow us to store, process and display it, and to send it to the providers
              named in the Privacy Policy, only as needed to run the apps for you.
            </li>
            <li>
              If you make something public, such as a Flashcats deck, anyone can see and use it in the
              app until you make it private or delete it.
            </li>
            <li>
              You must have the right to use everything you add, and it must not be illegal or
              infringe anyone else&apos;s rights. We may remove content that breaks these terms.
            </li>
            <li>Keep your own copy of anything important. We cannot promise to recover lost content.</li>
          </ul>
        </section>

        <section>
          <h2>3. AI features</h2>
          <p>
            AI-generated output can be wrong, incomplete or unsuitable. Check it before relying on it,
            especially in a resume or job application.
          </p>
        </section>

        <section>
          <h2>4. What credits are</h2>
          <ul>
            <li>
              Credits are a prepaid, limited, personal and revocable permission to use paid features
              in 34cats apps. They are a digital service, not a product you own.
            </li>
            <li>
              Credits are not money, e-money, a stored-value facility, a deposit or a financial
              instrument. They have no cash value, earn no interest and cannot be redeemed, exchanged
              or withdrawn for cash, except where the Refund Policy or the law says otherwise.
            </li>
            <li>
              Credits cannot be sold, gifted, traded or transferred to another person or account.
            </li>
            <li>
              Each feature costs a number of credits. We may change what features cost, add or remove
              features, and change pack sizes and prices at any time. Changes do not affect credits
              already spent.
            </li>
            <li>Credits you spend are not restored if you are unhappy with a result.</li>
            <li>
              Our ledger is the record of your balance. If credits are added by mistake, by a bug, or
              through a payment that is later reversed, we may remove them, even if that makes your
              balance negative.
            </li>
          </ul>
        </section>

        <section>
          <h2>5. Buying credits and refunds</h2>
          <ul>
            <li>
              Credit packs are sold through Stripe&apos;s Link service, which is the merchant of record
              for your purchase and appears on your receipt and card statement. Stripe&apos;s payment
              terms, shown at checkout, also apply to the payment. We provide the credits and the
              apps. We never see or store your full card details. You may only pay with a payment
              method you are authorised to use.
            </li>
            <li>
              The price is the one shown at checkout, where Stripe may add sales tax, VAT or GST.
              Bank fees that apply to you are your responsibility.
            </li>
            <li>
              Credits are added to your account once Stripe confirms the payment. This is normally
              within seconds but can take longer.
            </li>
            <li>
              All purchases are final except as set out in the <RefundPolicy />, which is part of
              these terms, or where Stripe or Link refunds you under its own rules. A full refund
              removes the credits from that purchase, which can leave your balance negative.
            </li>
          </ul>
        </section>

        <section>
          <h2>6. Free and promotional credits</h2>
          <p>
            Free credits (for example welcome credits) are given entirely at our discretion. We decide
            whether a claim qualifies, and that decision is final. Free credits have no monetary
            value, are never refundable, and may be reduced, refused or removed at any time, including
            if the activity they were given for is undone or was not genuine.
          </p>
        </section>

        <section>
          <h2>7. What you must not do</h2>
          <ul>
            <li>
              Pay with a stolen or unauthorised card, or file a payment dispute for a purchase you
              made and received.
            </li>
            <li>
              Use bots, scripts or other automation to obtain credits, or to use an app at a volume no
              ordinary person would. Connecting your own AI agent through a feature we provide for
              that, such as Stray&apos;s access tokens, is fine.
            </li>
            <li>Resell, share or transfer credits or account access.</li>
            <li>Exploit a bug, pricing error or loophole. If you find one, tell us; do not use it.</li>
            <li>
              Probe, attack, overload or interfere with the apps, or try to bypass usage limits or
              security controls.
            </li>
            <li>
              Upload malware, harass others, impersonate anyone, break the law or infringe someone
              else&apos;s rights.
            </li>
          </ul>
        </section>

        <section>
          <h2>8. What we may do</h2>
          <p>
            If we reasonably believe you have broken these terms, or that a payment is fraudulent or
            disputed, we may, without notice: suspend or close your account, remove or freeze credits,
            refuse or cancel purchases, limit your usage, and share relevant information with Stripe,
            card networks and the authorities. Credits removed for a breach of these terms are not
            refunded, to the extent the law allows.
          </p>
        </section>

        <section>
          <h2>9. The service</h2>
          <ul>
            <li>
              34cats is a small, experimental project. The apps are provided &quot;as is&quot; and
              &quot;as available&quot;, without warranties of any kind, to the fullest extent the law
              allows.
            </li>
            <li>
              We may apply usage limits, and we may change, pause or shut down any app or the credits
              system at any time. If we shut the credits system down permanently, the{" "}
              <RefundPolicy /> explains what happens to unused purchased credits.
            </li>
            <li>
              The apps rely on third-party services, listed in the Privacy Policy. We are not
              responsible for their availability or content.
            </li>
            <li>
              The 34cats name, logos, designs and software belong to 34cats, except for software we
              release under its own licence.
            </li>
            <li>
              We are not liable for indirect or consequential loss, lost profits, lost data or lost
              opportunities. Our total liability to you for anything connected with the apps is limited
              to the amount you paid us for credits in the six months before the event giving rise to
              the claim.
            </li>
            <li>
              Nothing in these terms excludes or limits liability or consumer rights that cannot
              legally be excluded or limited.
            </li>
            <li>
              You are responsible for losses we suffer because of your fraud or your deliberate breach
              of these terms.
            </li>
          </ul>
        </section>

        <section>
          <h2>10. Changes</h2>
          <p>
            We may update these terms. The date at the top shows the latest version. If you keep using
            the apps after a change, you accept the updated terms.
          </p>
        </section>

        <section>
          <h2>11. Governing law</h2>
          <p>
            These terms are governed by the laws of Singapore, and the courts of Singapore have
            jurisdiction over any dispute. This does not take away consumer protections you are
            entitled to under the mandatory laws of the place where you live.
          </p>
        </section>

        <section>
          <h2>12. Contact</h2>
          <p>
            Questions about these terms:{" "}
            <a href="mailto:34cats.dev@gmail.com">34cats.dev@gmail.com</a>
          </p>
        </section>
      </div>
    </LegalDocument>
  );
}
