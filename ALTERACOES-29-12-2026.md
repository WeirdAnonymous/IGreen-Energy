# Alterações — 29/12/2026

## Primeira rodada
- Incluído o iGreen Club como uma solução própria, sem classificá-lo como Conexão.
- Criado conteúdo para o Club gratuito, Club+ e Telemedicina, com modalidades, valores, horários, especialidades, agendamento, receitas, orientação veterinária, privacidade e limites do serviço.
- Incluída a informação de cashback do Club+ Total com a ressalva de que o guia não informa frequência nem quantidade de utilizações.
- Revisada a Conexão Aqua com preço de venda de R$ 150,00 por unidade, vida útil estimada de 5 anos e garantia de 1 ano contra defeitos de fabricação.
- Atualizadas a listagem, a comparação e a escolha por objetivo para incluir o iGreen Club.

## Continuação da revisão
- Separado o conteúdo público da Conexão Mob: a página agora explica a experiência de motoristas que utilizam a rede de recarga.
- Removidos da apresentação pública e da base de respostas da Sol os trechos de operação da Licença Mob, investimento, divisão de faturamento, custos e processos de implantação do eletroposto.
- Atualizado o guia geral para descrever a Mob como rede de recarga para veículos compatíveis.
- Ajustadas as sugestões da Sol para Mob e incluídas sugestões específicas para iGreen Club e Telemedicina.
- Atualizada a base da Sol para reconhecer perguntas sobre iGreen Club, Club+ e Telemedicina e consultar o guia correspondente.
- Padronizada a comunicação com clientes como “equipe de atendimento iGreen”, evitando termos internos de operação.
- Ajustados os títulos e textos da página de soluções para diferenciar as oito Conexões do aplicativo iGreen Club.
- Criados testes de regressão para o conteúdo público da Mob, preço/garantia do Aqua e modalidades do Club+.

## Observações e validações
- Os nomes utilizados são **iGreen Club** e **Telemedicina**. “Haiku” não aparece no projeto.
- O valor de venda do Aqua está definido em R$ 150,00 por unidade, conforme confirmação do usuário.
- O guia do Club+ mantém a ressalva sobre a frequência do cashback, pois essa regra não está especificada no material enviado.
- Os arquivos JSON foram validados e os conteúdos alterados foram conferidos.
- Não foi possível executar o build nem os testes automatizados: a instalação das dependências excedeu o tempo disponível e o projeto não possui `node_modules` nesta sessão. O TypeScript também não pôde concluir a checagem porque faltam os tipos de Vite e Vitest.
