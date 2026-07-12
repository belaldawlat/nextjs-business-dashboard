import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: PageHeaderProps) {
  return (
    <section className={cn("flex flex-col gap-2", className)}>
      {eyebrow ? (
        <p className="text-sm font-medium text-sky-600 dark:text-sky-300">{eyebrow}</p>
      ) : null}
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h1>
      {description ? (
        <p className="text-sm text-slate-600 dark:text-slate-300">{description}</p>
      ) : null}
    </section>
  );
}
