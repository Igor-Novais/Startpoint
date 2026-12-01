# Roteiro de testes – Startpoint

Passo a passo para conferir o sistema antes da apresentação.

Responsável: Bruno Teixeira Souto Maior (Scrum Master)

## 1. Subir o sistema

1. Abrir o Docker Desktop e esperar "Engine running".
2. Na pasta do projeto, rodar `docker compose down -v` (banco limpo) e depois `docker compose up --build`.
3. Esperar a mensagem "Conectado ao MySQL (startpoint_db)".
4. Abrir `http://127.0.0.1:3000`.

## 2. Teste automático da API

Com o sistema ligado, em outro terminal, na pasta `backend`:

```
npm test
```

Resultado esperado: `29 testes passaram, 0 falharam.`

## 3. Contas de teste

| Tipo | E-mail | Senha |
| --- | --- | --- |
| Jovem | ana@teste.com | 123456 |
| Empresa | empresa@teste.com | 123456 |
| Administrador | admin@startpoint.com | admin123 |

## 4. Fluxo completo (marcar cada item)

- [ ] Entrar como Ana: abre o diagnóstico. Marcar "Informática básica" e área "Logística".
- [ ] Ver a trilha com 4 cursos e o Início com 13% de aderência.
- [ ] Concluir "Logística: expedição e recebimento": trilha e aderência vão para 25%.
- [ ] Abrir Vagas: porcentagem, "O que falta" e o curso de cada item.
- [ ] Entrar como empresa: vaga "Aprendiz de Almoxarifado" aguardando aprovação.
- [ ] Entrar como administrador: aprovar a vaga.
- [ ] Voltar como Ana: a vaga aprovada aparece no mural.

## 5. Casos de teste de validação

| Caso | O que fazer | Esperado |
| --- | --- | --- |
| CT01 | Criar conta com senhas diferentes | "As senhas não são iguais." |
| CT02 | Criar conta com e-mail já cadastrado | "Este e-mail já está cadastrado." |
| CT03 | Entrar com senha errada | "E-mail ou senha incorretos." |
| CT04 | Abrir trilha.html sem login | Volta para o login |
| CT18 | Enviar vaga sem requisito obrigatório | "Marque pelo menos um requisito obrigatório." |
| CT21 | Jovem abre admin.html | Volta para a tela do jovem |

## 6. Celular, PWA e navegadores

- [ ] F12 + Ctrl+Shift+M, escolher um celular: telas sem rolagem lateral.
- [ ] Tema escuro: textos legíveis em todas as telas.
- [ ] Chrome: ícone de instalar na barra de endereço abre o Startpoint como aplicativo (CT23).
- [ ] Mesma tela no Chrome, no Edge e no Firefox (CT24).

## Se algo der errado

- Porta 3000 ocupada: fechar outro servidor aberto ou reiniciar o Docker.
- Dados bagunçados de testes anteriores: `docker compose down -v` e subir de novo.
