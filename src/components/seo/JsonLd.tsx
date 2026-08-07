/**
 * Renders a JSON-LD block. Server component — the payload is built on the
 * server and never re-serialised on the client.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escaping `<` closes the `</script>` breakout hole that plain
      // JSON.stringify leaves open if any translated string ever contains one.
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
