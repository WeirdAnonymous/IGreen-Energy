import content from "@/lib/guide-content.json";
import type { ConnectionId } from "@/lib/connections";
type Block = { kind: string; text?: string; rows?: string[][]; q?: string; a?: string };
export function GuideContent({ connection }: { connection: ConnectionId }) {
  const blocks: Block[] = content[connection];
  return (
    <div className="detailed-guide">
      {blocks.map((b, i) =>
        b.kind === "step" ? (
          <section key={i} className="guide-step">
            <h3>{b.q}</h3>
            <p>{b.a}</p>
          </section>
        ) : b.kind === "faq" ? (
          <details key={i} className="faq-item">
            <summary>{b.q}</summary>
            <p>{b.a}</p>
          </details>
        ) : b.kind === "heading" ? (
          <h3 key={i} id={`parte-${i}`}>{b.text}</h3>
        ) : b.kind === "table" ? (
          <div key={i} className="guide-table-wrap">
            <table>
              <tbody>
                {b.rows?.map((row, j) => (
                  <tr key={j}>
                    {row.map((cell, k) =>
                      j === 0 ? (
                        <th key={k} scope="col">
                          {cell}
                        </th>
                      ) : (
                        <td key={k}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p key={i} className={b.text?.startsWith("•") ? "guide-bullet" : ""}>
            {b.text?.replace(/^•\s*/, "")}
          </p>
        ),
      )}
    </div>
  );
}

export function GuideMenu({ connection }: { connection: ConnectionId }) {
  const blocks: Block[] = content[connection];
  return (
    <nav className="guide-menu" aria-label="Partes do guia">
      {blocks.map((b, i) =>
        b.kind === "heading" ? (
          <a key={i} href={`#parte-${i}`}>
            {b.text}
          </a>
        ) : null,
      )}
    </nav>
  );
}
