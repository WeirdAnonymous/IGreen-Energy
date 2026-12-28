import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/duvidas")({
  head: () =>
    pageHead(
      "Dúvidas frequentes",
      "Respostas sobre energia por assinatura, usinas solares e as oito Conexões iGreen.",
    ),
  component: FAQ,
});
const questions = [
  [
    "Preciso instalar placas para economizar com a Conexão Green?",
    "Não. A Conexão Green destina créditos de fazendas solares à sua unidade consumidora. Você não compra nem instala equipamentos.",
  ],
  [
    "A minha conta de luz vai zerar?",
    "Não. Você continua pagando à distribuidora o custo de disponibilidade, impostos e eventual consumo excedente. Em usinas próprias, também podem existir CIP e Fio B.",
  ],
  [
    "O desconto é garantido para todo mundo?",
    "Não. O percentual depende do consumo, estado, distribuidora e proposta. As referências do guia não substituem a análise do seu caso.",
  ],
  [
    "Quando começam os créditos da Conexão Green?",
    "Após a validação e a contratação, o prazo de injeção depende da distribuidora. Em algumas regiões, pode chegar a 120 dias.",
  ],
  [
    "Solar e Placas são a mesma coisa?",
    "Não. Na Solar, um fundo financia a usina, você paga mensalidades e se torna dono ao final do contrato. Na Placas, você compra a usina completa e é dono desde o primeiro dia.",
  ],
  [
    "Posso usar mais de uma Conexão?",
    "Sim. Você pode combinar serviços como Conexão Green na conta de luz, Seguros no veículo e Telecom no celular. Os serviços são acompanhados no iGreen Club.",
  ],
  [
    "O pagamento já ativa o seguro?",
    "Não. É necessário que a vistoria seja aprovada e que o veículo tenha status Ativo. As coberturas seguem as condições da apólice.",
  ],
  [
    "Posso manter meu número na Telecom?",
    "Sim, por portabilidade. Confira a cobertura, o plano e a compatibilidade do aparelho nos canais oficiais antes de contratar.",
  ],
  [
    "O que o iGreen Aqua faz?",
    "É um bloqueador de ar instalado depois do hidrômetro, para o ar da tubulação não ser registrado como água. A economia pode chegar a até 30%, sem percentual mínimo garantido.",
  ],
  [
    "O Aqua funciona em apartamento?",
    "Não. Ele é para casas e comércios com hidrômetro mecânico. Também não deve ser usado com hidrômetro digital ou ultrassônico.",
  ],
  [
    "Quem pode ter um eletroposto pela Conexão Mob?",
    "Empresas com CNPJ. Todo local passa por análise e vistoria técnica, e o retorno não é garantido.",
  ],
  [
    "Como recarrego meu carro elétrico na rede iGreen?",
    "Pelo aplicativo iGreen Club, pagando por kWh. A velocidade da recarga depende do carro, do cabo, da temperatura e do nível da bateria.",
  ],
  [
    "Quem pode entrar na Conexão Livre?",
    "Empresas do Grupo A (média ou alta tensão), com transformador próprio e demanda contratada. Para baixa tensão, veja a Conexão Green.",
  ],
  [
    "Quanto se economiza na Conexão Livre?",
    "Não há percentual padrão. Depende da análise da fatura e do perfil de consumo da empresa.",
  ],
  [
    "Como começo meu cadastro?",
    "A Conexão Green usa o link oficial do licenciado. Para as outras Conexões, a contratação pode envolver simulação, cotação ou proposta específica.",
  ],
];
function FAQ() {
  return (
    <main className="content-page page-width">
      <div className="prose-width">
        <div className="eyebrow text-primary">Decida com tranquilidade</div>
        <h1 className="mt-4">Suas dúvidas, respondidas.</h1>
        <p className="section-intro mb-5">
          Informações dos guias para clientes. Para condições específicas, consulte sua proposta e
          seu contrato.
        </p>
        {questions.map(([q, a]) => (
          <details key={q} className="faq-item">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
