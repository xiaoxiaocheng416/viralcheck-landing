interface SectionHeaderProps {
  title: string;
  subtitle: string;
  description: string;
}

export function SectionHeader({
  title,
  subtitle,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-xl text-muted-foreground">{subtitle}</p>
      <p className="mt-6 text-base text-muted-foreground">{description}</p>
    </div>
  );
}
