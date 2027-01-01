interface StatStripProps {
  label: string;
  stats: { value: string; label: string }[];
}

export function StatStrip({ label, stats }: StatStripProps) {
  return (
    <section aria-label={label} className="bg-primary-950 text-white">
      <dl className="container grid grid-cols-2 gap-6 py-8 lg:grid-cols-4 lg:py-10">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="text-primary-100">{stat.label}</dt>
            <dd className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
