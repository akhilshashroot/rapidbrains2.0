import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/contact.css";
import ContactForm from "@/components/sections/contact/contact-form";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Contact RapidBrains | Reach Our Remote Hiring Team",
  description:
    "Have a hiring requirement? Get in touch with RapidBrains via our contact form, phone, or email. We'll connect you with the right remote talent fast.",
  path: "/contact/",
});

const TRAIL = [{ name: "Home", path: "/" }, { name: "Contact" }];

export default function ContactPage() {
  return (
    <GuidePageFrame trail={TRAIL} current={[]}>
      <section className="rb-hg ct-hero">
        <div className="wrap">
          <Breadcrumbs trail={TRAIL} />
          <h1>Let’s talk.</h1>
          <p className="ct-lede">
            Let’s make something great together. Tell us what you need and our team will get back to you shortly.
          </p>
        </div>
      </section>
      <section className="ct-sec">
        <div className="wrap ct-grid">
          <div className="ct-info">
            <div className="ct-card">
              <small>Address</small>
              <p>
                16192 Coastal Highway
                <br />
                Lewes, Delaware 19958
                <br />
                United States
              </p>
            </div>
            <div className="ct-card">
              <small>Phone</small>
              <div className="ct-row">
                <span>US</span>
                <a href="tel:+13025502343">+1 (302) 550 2343</a>
              </div>
              <div className="ct-row">
                <span>IN</span>
                <a href="tel:+914844041616">+91 (484) 404 1616</a>
              </div>
            </div>
            <div className="ct-card">
              <small>E-mail</small>
              <p>
                <a href="mailto:contact@rapidbrains.com">contact@rapidbrains.com</a>
              </p>
              <p>
                <a href="mailto:info@rapidbrains.com">info@rapidbrains.com</a>
              </p>
            </div>
          </div>
          <div className="ct-form">
            <h2>Drop us a line</h2>
            <p>Reach out to us from our contact form and we will get back to you shortly.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </GuidePageFrame>
  );
}
