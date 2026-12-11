/* Le code source sain ; les caractères qui manquent encore au flux sont soulignés. */
export function CodeSain({ code, justes }: { code: string; justes: boolean[] }) {
  return (
    <pre className="buf">
      {[...code].map((ch, i) =>
        ch === '\n' || justes[i] ? (
          ch
        ) : (
          <span key={i} className="aecrire">
            {ch}
          </span>
        )
      )}
    </pre>
  );
}
