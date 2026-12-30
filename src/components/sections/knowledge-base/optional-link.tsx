import type { ReactNode } from "react";
import { linkTarget } from "@/lib/blog/inline";

type Props = {
  url: string;
  /** Adds "Coming soon" to a text without a link. */
  markSoon?: boolean;
  children: ReactNode;
};

/** A link to an address written in the CRM, or plain text when there is none yet. */
export default function OptionalLink({ url, markSoon, children }: Props) {
  const target = linkTarget(url);
  if (!target) {
    return (
      <span>
        {children}
        {markSoon && <em className="kb-soon">Coming soon</em>}
      </span>
    );
  }
  return (
    <a
      href={target.href}
      {...(target.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
