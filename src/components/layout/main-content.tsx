import type { ReactNode } from "react";

type MainContentProps = {
  children: ReactNode;
};

export default function MainContent({ children }: MainContentProps) {
  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8"
    >
      {children}
    </main>
  );
}
