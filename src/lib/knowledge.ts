import content from "@/lib/guide-content.json";
import { connections, type ConnectionId } from "@/lib/connections";

type Block = { kind: string; text?: string; rows?: string[][]; q?: string; a?: string };
export type KnowledgeEntry = {
  id: string;
  connection: ConnectionId;
  connectionName: string;
  title: string;
  text: string;
  kind: string;
};

const entries: KnowledgeEntry[] = [];
for (const connection of connections) {
  const blocks = content[connection.id] as Block[];
  let heading = `Conexão ${connection.name}`;
  blocks.forEach((block, index) => {
    if (block.kind === "heading" && block.text) heading = block.text;
    const title = block.q || heading;
    const text =
      block.text ||
      [block.q, block.a].filter(Boolean).join(" ") ||
      (block.rows ?? []).flat().join(" ");
    if (!text) return;
    entries.push({
      id: `${connection.id}-${index}`,
      connection: connection.id,
      connectionName: connection.name,
      title,
      text,
      kind: block.kind,
    });
  });
}

export const knowledgeEntries = entries;

export function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

export function searchKnowledge(query: string, limit = 30) {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return knowledgeEntries
    .map((entry) => {
      const title = normalizeSearch(`${entry.connectionName} ${entry.title}`);
      const text = normalizeSearch(entry.text);
      const matches = terms.filter((term) => title.includes(term) || text.includes(term));
      if (matches.length !== terms.length) return { entry, score: 0 };
      const score = matches.reduce((total, term) => total + (title.includes(term) ? 3 : 1), 0);
      return { entry, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((result) => result.entry);
}
