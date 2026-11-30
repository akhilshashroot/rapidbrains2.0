type HeroProps = {
  heading: string;
  subtitle: string;
};

export default function Hero({ heading, subtitle }: HeroProps) {
  return (
    <section className="mx-auto w-full max-w-3xl text-center">
      <h1 className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl">
        {heading}
      </h1>
      <p className="mt-4 text-base text-slate-600 sm:mt-6 sm:text-lg md:text-xl dark:text-slate-300">
        {subtitle}
      </p>
    </section>
  );
}
