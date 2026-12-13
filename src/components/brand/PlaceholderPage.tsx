type PlaceholderPageProps = {
  title: string;
  description?: string;
};

export function PlaceholderPage({ title, description = "This page is taking shape." }: PlaceholderPageProps) {
  return (
    <section className="mx-auto flex min-h-[58vh] w-full max-w-6xl flex-col justify-center px-5 py-16 sm:px-8">
      <p className="font-hand text-xl text-brand-terracotta">WishBridge</p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">{description}</p>
      <div aria-hidden="true" className="mt-10 h-px w-24 bg-brand-brass" />
    </section>
  );
}