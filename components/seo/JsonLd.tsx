/** JSON-LD en el HTML inicial (componente de servidor). Se escapa «<» para que ningún texto pueda cerrar el script. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
