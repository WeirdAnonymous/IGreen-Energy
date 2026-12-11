import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/privacidade")({
  head: () =>
    pageHead(
      "Privacidade",
      "Saiba quais informações são registradas nesta apresentação e como funciona o cadastro oficial.",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <main className="content-page page-width">
      <div className="prose-width">
        <h1>Privacidade</h1>
        <p className="article-p">
          Esta primeira etapa não solicita nome, telefone, CPF, endereço nem fatura de energia. Não
          há formulário de dados pessoais neste site.
        </p>
        <h2>Registros de navegação</h2>
        <p className="article-p">
          Registramos o acesso à página inicial, as Conexões consultadas, os resultados da escolha
          por objetivo e os cliques de interesse. Os registros incluem o tipo de evento, a Conexão,
          a data e a origem direta ou QR Code, sem identificador de visitante. Eles não são
          disponibilizados para consulta pública.
        </p>
        <h2>Conversas com a Sol</h2>
        <p className="article-p">
          O atendimento começa somente após seu consentimento para salvar as mensagens na
          plataforma. Você pode criar até 50 conversas, vinculadas a uma sessão privada neste
          navegador, sem cadastro de conta. Uma sessão dura até 30 dias; seus dados não são
          compartilhados com outros visitantes. Não envie CPF, documentos ou dados bancários. Você
          pode renomear, pesquisar, excluir uma conversa ou apagar todo o histórico; a exclusão
          também remove as mensagens armazenadas. Respostas interrompidas não são salvas como
          concluídas. As perguntas são processadas por um serviço de inteligência artificial para
          gerar respostas, usando o conteúdo informativo das Conexões.
        </p>
        <h2>Atendimento humano</h2>
        <p className="article-p">
          Ao clicar em WhatsApp, você abre uma conversa com o licenciado no número (51) 98439-4480.
          Só você decide quais informações enviar; a Sol não encaminha o histórico automaticamente.
        </p>
        <h2>Cadastro oficial</h2>
        <p className="article-p">
          Ao prosseguir com a Conexão Green, você sai desta apresentação e acessa o cadastro oficial da
          iGreen vinculado ao licenciado. Os dados fornecidos nesse destino seguem as regras de
          privacidade e os termos apresentados pela iGreen.
        </p>
        <h2>Antes de coletar dados pessoais</h2>
        <p className="article-p">
          Uma futura etapa de captação própria deverá informar o responsável pelo tratamento, o
          canal para exercer seus direitos, a finalidade, o prazo de armazenamento e o consentimento
          necessário. Essa coleta ainda não está ativa.
        </p>
        <h2>Serviços externos</h2>
        <p className="article-p">
          A hospedagem e os serviços de entrega de arquivos podem processar informações técnicas
          para segurança e funcionamento. A tipografia é carregada pelo Google Fonts. Os conteúdos
          dos materiais são apresentados no próprio site.
        </p>
      </div>
    </main>
  );
}
