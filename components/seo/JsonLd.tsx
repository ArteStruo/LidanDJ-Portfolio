type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Renders schema.org JSON-LD. `<` is escaped so data can never close the tag. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
