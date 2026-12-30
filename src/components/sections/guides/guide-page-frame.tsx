import "@/styles/site/shared-9e6dc160.css";
import "@/styles/site/shared-5b5060ee.css";
import "@/styles/site/global-01ab2d6e.css";
import "@/styles/site/about-c0c6ddd0.css";
import "@/styles/site/global-b2f00192.css";
import "@/styles/site/global-a356b90d.css";
import "@/styles/site/global-28fd9e0d.css";
import "@/styles/site/global-db6acfe4.css";
import "@/styles/site/global-19e78914.css";
import "@/styles/site/global-a767940f.css";
import "@/styles/site/global-7cec875c.css";
import "@/styles/site/shared-1c87a20c.css";
import "@/styles/site/global-ded8831b.css";
import "@/styles/site/global-c595f5c0.css";
import { Fragment, type ReactNode } from "react";
import CallbackSection from "@/components/common/callback";
import JsonLd from "@/components/common/json-ld";
import PageScripts from "@/components/common/page-scripts";
import SiteFonts from "@/components/common/site-fonts";
import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";
import { absoluteUrl, href } from "@/lib/paths";

type Crumb = { name: string; path?: string };

const SCRIPTS = ["/js/0f0050b4.js", "/js/7f94852d.js", "/js/27223ab1.js", "/js/c9271cb2.js"];

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav className="hod-crumbs" aria-label="Breadcrumb">
      {trail.map(({ name, path }) =>
        path ? (
          <Fragment key={name}>
            <a href={href(path)}>{name}</a>
            <span>/</span>
          </Fragment>
        ) : (
          <b key={name}>{name}</b>
        ),
      )}
    </nav>
  );
}

const breadcrumbData = (trail: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: path && absoluteUrl(path),
  })),
});

type Props = {
  trail: Crumb[];
  data?: object[];
  /** Links to mark in the header menu; "Guides" by default. */
  current?: number[];
  children: ReactNode;
};

/** Header, footer and scripts around the guide, knowledge base, contact and legal pages. */
export default function GuidePageFrame({ trail, data = [], current = [31], children }: Props) {
  return (
    <>
      <SiteFonts faces={[{"family":"Metropolis","weight":"400","file":"/assets/7b9a798c.woff2"},{"family":"Manrope","weight":"200","file":"/assets/e64effcb.woff2"},{"family":"Manrope","weight":"300","file":"/assets/4e3d30ad.woff2"},{"family":"Manrope","weight":"400","file":"/assets/8017c813.woff2"},{"family":"Manrope","weight":"500","file":"/assets/ec752716.woff2"},{"family":"Manrope","weight":"600","file":"/assets/8553b2f2.woff2"},{"family":"Manrope","weight":"700","file":"/assets/f2d70c06.woff2"},{"family":"Manrope","weight":"800","file":"/assets/d2655dd4.woff2"},{"family":"RB Header Manrope","weight":"200 800","file":"/assets/a27b3391.woff2"}]} />
      <JsonLd json={JSON.stringify([breadcrumbData(trail), ...data])} />
      <div className="page">
        <SiteHeader current={current} />
        <main id="top">{children}</main>
        <CallbackSection />
        <SiteFooter />
      </div>
      <div className="toast" id="toast">
        Thanks — your request has been noted in this demo.
      </div>
      <PageScripts scripts={SCRIPTS} />
    </>
  );
}
