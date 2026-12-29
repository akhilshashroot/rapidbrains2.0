export default function Eyebrow({ children }: { children: string }) {
  return (
    <span className="eb" style={{ gap: 0 }}>
      {children}
    </span>
  );
}
