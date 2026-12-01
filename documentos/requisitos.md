# Requisitos do Startpoint – situação final

Lista conferida com o sistema na entrega final. Situação: **Implementado**, **Parcial** ou **A fazer**.

Responsável pela conferência: Caio Furlan (Product Owner)

## Requisitos funcionais

| Código | Descrição | Situação |
| --- | --- | --- |
| RF01 | Cadastrar usuário com nome, e-mail, senha e confirmação de senha | Implementado |
| RF02 | Autenticar por e-mail e senha e manter a sessão por token | Implementado |
| RF03 | Recuperar a senha pelo e-mail cadastrado | Parcial: a tela existe, o envio do e-mail não |
| RF04 | Diagnóstico em quatro etapas, editável pelo Perfil | Implementado |
| RF05 | Gerar a trilha a partir do diagnóstico e das vagas da área | Implementado |
| RF06 | Listar os cursos ativos por área, indicando os que já estão na trilha | Implementado |
| RF07 | Adicionar e remover cursos da trilha | Implementado |
| RF08 | Marcar cursos como concluídos e mostrar o percentual da trilha | Implementado |
| RF09 | Listar vagas com filtros de cidade e área, com aderência e o que falta | Implementado |
| RF10 | Indicar um curso que ensina cada requisito que falta | Implementado |
| RF11 | Encaminhar ao site ou e-mail de candidatura, com confirmação antes | Implementado |
| RF12 | Mostrar o perfil e permitir sair da conta | Implementado |
| RF13 | Tema claro e escuro, lembrando a escolha | Implementado |
| RF14 | Instalar o sistema na tela inicial (PWA) | Implementado |
| RF15 | Conta de empresa, separada da conta de jovem | Implementado |
| RF16 | Empresa cadastra, edita e encerra as próprias vagas | Implementado |
| RF17 | Administrador aprova, recusa, desativa e reativa vagas | Implementado |
| RF18 | Administrador cadastra, edita, desativa e reativa cursos | Implementado |
| RF19 | Resumo do administrador (vagas aguardando, publicadas, cursos, jovens e empresas) | Implementado |
| RF20 | Notificações de vagas novas e inscrições abertas | A fazer |

## Requisitos não funcionais

| Código | Tipo | Como foi atendido | Situação |
| --- | --- | --- | --- |
| RNF01 | Segurança | Senha só como hash bcrypt, token JWT de 8 horas, SQL com parâmetros | Implementado |
| RNF02 | Segurança | Cada usuário só mexe nos próprios dados; rota de outro tipo de conta responde 403 | Implementado |
| RNF03 | Usabilidade | Textos curtos, botões grandes e mensagens de erro em português | Implementado |
| RNF04 | Responsividade | Telas testadas em 360, 390 e 1280 px, sem rolagem lateral | Implementado |
| RNF05 | Compatibilidade | Testado no Chrome, no Edge e no Firefox (CT24) | Implementado |
| RNF06 | Desempenho | Índices nas colunas dos filtros | Implementado |
| RNF07 | Manutenibilidade | Back-end em rotas, controllers e models; um script por tela | Implementado |
| RNF08 | Privacidade | Só os dados necessários para a trilha | Implementado |
| RNF09 | Portabilidade | Docker sobe o banco e a API com um comando | Implementado |
| RNF10 | Disponibilidade | PWA: telas já visitadas abrem sem internet | Implementado |

## Regras de negócio principais

- O e-mail é único (RN01).
- A trilha só usa as competências pedidas pelas vagas ativas da área que o jovem ainda não tem (RN04).
- Cursos da área do jovem vêm primeiro; curso que não ensina nada novo não entra (RN05).
- Aderência = requisitos que o jovem tem ÷ total de requisitos da vaga × 100 (RN09).
- Vaga de empresa fica "Aguardando aprovação" até o administrador aprovar (RN12).
- Toda vaga precisa de pelo menos um requisito obrigatório (RN13).
