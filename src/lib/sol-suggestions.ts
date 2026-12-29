import type { UIMessage } from "ai";

const topics: Array<{ words: string[]; questions: string[] }> = [
  {
    words: ["placa", "solar", "usina"],
    questions: [
      "Compare Solar e Placas",
      "Quais custos continuam na conta?",
      "Explique em passos simples",
    ],
  },
  {
    words: ["green", "crédito", "assinatura"],
    questions: [
      "Como funciona o cadastro da Conexão Green?",
      "O que fica fora do desconto?",
      "Faça uma simulação ilustrativa",
    ],
  },
  {
    words: ["seguro", "cobertura", "vistoria"],
    questions: [
      "Quando a cobertura começa?",
      "Compare os planos do seguro",
      "Como funciona o cancelamento?",
    ],
  },
  {
    words: ["telecom", "celular", "chip", "portabilidade"],
    questions: [
      "Compare os planos de celular",
      "Como funciona a portabilidade?",
      "O que preciso conferir antes?",
    ],
  },
  {
    words: ["livre", "grupo a", "empresa"],
    questions: [
      "Para quem é a Conexão Livre?",
      "Qual a diferença para a Conexão Green?",
      "Como pedir uma análise?",
    ],
  },
  {
    words: ["mob", "recarga", "elétrico", "eletroposto"],
    questions: [
      "Como funciona a recarga?",
      "O que influencia a potência?",
      "Como encontro um ponto de recarga?",
    ],
  },
  {
    words: ["club", "telemedicina", "consulta online", "desconto"],
    questions: [
      "Qual é a diferença entre iGreen Club e Club+?",
      "Como funciona a Telemedicina?",
      "Quais são os valores e modalidades?",
    ],
  },
  {
    words: ["aqua", "água", "agua", "hidrômetro", "hidrometro", "bloqueador"],
    questions: [
      "Como funciona o iGreen Aqua?",
      "Onde posso instalar?",
      "Funciona em apartamento?",
    ],
  },
];

export function suggestionsFor(message?: UIMessage) {
  const text =
    message?.parts
      .filter((part) => part.type === "text")
      .map((part) => part.text)
      .join(" ")
      .toLocaleLowerCase("pt-BR") ?? "";
  const topic = topics.find((item) => item.words.some((word) => text.includes(word)));
  return (
    topic?.questions ?? [
      "Qual Conexão combina comigo?",
      "Compare a Conexão Green e a Conexão Solar",
      "Quero falar com uma pessoa",
    ]
  );
}
