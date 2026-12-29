type SectionHeadingProps = { label: string; title: string; title_muted: string; intro?: string };

export default function SectionHeading({ label, title, title_muted, intro }: SectionHeadingProps) {
  return (
    <div className="rbh-head rbh-rv">
      <div>
        {label && (
          <span className="rbh-kicker">
            <i />
            {label}
          </span>
        )}
        <h2 className="rbh-h2">
          {title}
          {title_muted && (
            <>
              <br />
              <span>{title_muted}</span>
            </>
          )}
        </h2>
      </div>
      {intro && <p className="rbh-lede">{intro}</p>}
    </div>
  );
}
