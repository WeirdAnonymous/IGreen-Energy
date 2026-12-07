# iGreen — plano de evolução

## Versão independente para GitHub e Vercel

- [x] Remover dependências e integrações de editor/ambiente de construção hospedado.
- [x] Substituir a configuração Vite específica do editor por TanStack Start + Nitro.
- [x] Adicionar configuração de detecção do Vercel.
- [x] Substituir o gateway de IA proprietário por adaptador HTTP compatível e configurável pelo servidor.
- [x] Manter credenciais de IA e Supabase somente no servidor.
- [x] Adicionar exemplo de ambiente sem segredos e documentação de instalação.
- [x] Adicionar renovação periódica do bloqueio durante respostas longas.
- [x] Adicionar testes unitários básicos do adaptador de IA.

## Próximas etapas recomendadas

- [ ] Instalar dependências e regenerar um lockfile com o gerenciador escolhido.
- [ ] Executar testes, lint, verificação TypeScript e build em ambiente Node/Vercel.
- [ ] Configurar um projeto Supabase independente e aplicar as migrações.
- [ ] Configurar um endpoint de IA compatível no servidor e validar streaming real.
- [ ] Implementar resumo persistente de conversas longas, com controle de privacidade.
- [ ] Implementar pesquisa documental com referência de origem para respostas comerciais.
- [ ] Implementar painel administrativo com autenticação e lista explícita de administradores.
- [ ] Implementar gestão de solicitações de atendimento humano com consentimento.
- [ ] Implementar auditoria de documentos, validade e respostas comerciais.

## Funcionalidades já presentes na versão de origem

- Histórico de conversas privadas, criação, renomeação, pesquisa, restauração e exclusão.
- Comparador de Conexões, simulador ilustrativo, sugestões e central de conhecimento.
- Páginas das Conexões, contato, compartilhamento, privacidade e layout responsivo.

## Validação anterior

A versão de origem registra 25 testes aprovados e verificações de navegação descritas no histórico do projeto. **Essa validação não substitui a execução dos testes após a remoção das integrações antigas.** A versão independente precisa passar por testes e build antes da publicação.

## Condições permanentes

- Informações comerciais somente dos guias aprovados; sem garantir economia, retorno ou resultados.
- Não automatizar nem fazer engenharia reversa de sistemas iGreen.
- Não publicar chaves, tokens, URLs privadas de banco ou dados de clientes no repositório.
