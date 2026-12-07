type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  id?: string;
  as?: "h1" | "h2";
  action?: React.ReactNode;
  children?: React.ReactNode;
};

/**
 * Section opener styled like a tracklist entry: "01 Listen", then the heading.
 */
export function SectionHeading({
  index,
  label,
  title,
  id,
  as: Tag = "h2",
  action,
  children,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="index-label">
          <b>{index}</b>
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          {label}
        </p>
        <Tag id={id} className={`${Tag === "h1" ? "display text-[clamp(3.5rem,9vw,7.5rem)]" : "h2"} mt-5`}>
          {title}
        </Tag>
        {children ? <div className="lead mt-6 max-w-2xl">{children}</div> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
