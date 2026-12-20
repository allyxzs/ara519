<div align="center">
  <img src="public/assets/ara-519-logo-dark.png" alt="ARA 519" width="420" />

  ### CASA, NO SEU RITMO.
  **Uma casa inteligente que entende o contexto e respeita seus limites.**

  ![Next.js](https://img.shields.io/badge/Next.js-15-222?style=flat-square&logo=next.js)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
  ![MQTT](https://img.shields.io/badge/MQTT-ready-660066?style=flat-square)
  ![Offline](https://img.shields.io/badge/básico-offline-4BB88A?style=flat-square)
</div>

---

## Uma casa que entende o que você quer dizer

ARA 519 transforma frases simples em rotinas coordenadas. Diga **“modo cinema”**, **“vou dormir”** ou **“apague as luzes”**. A interpretação básica roda localmente; ações sensíveis, como destrancar a porta, param para pedir confirmação explícita.

![Painel do ARA 519](public/previews/dashboard.png)

## O que já funciona

- **Comandos naturais em português:** interpretação local para cenas, iluminação, temperatura e fechadura.
- **Confirmação de segurança:** destrancar porta exige uma etapa explícita e explica o risco.
- **Modo offline:** comandos básicos e rotinas continuam disponíveis sem internet ou LLM. O painel demonstra a alternância de conexão.
- **Voz no navegador:** entrada por fala em navegadores que oferecem reconhecimento de voz em português.
- **MQTT opcional:** envia ações já interpretadas para um broker configurado no servidor; sem broker, funciona como simulador local.
- **LLM opcional:** se configurado, ajuda apenas a normalizar pedidos vagos para uma lista fechada de frases. O parser local continua decidindo a ação e exigindo confirmação para destrancar.
- **Estado e histórico locais:** o demo guarda mudanças no navegador para que a casa de demonstração continue como você deixou.
- **Alerta de anomalia demonstrável:** use **Testar alerta** para simular a porta aberta de madrugada e ver a sugestão de resposta. Sensores reais ainda precisam ser conectados ao Home Assistant.

## Uma interação segura

```text
“Destranque a porta”
        ↓
ARA explica a ação e mostra a confirmação
        ↓
Você confirma ou cancela
        ↓
A ação confirmada entra no histórico
```

Rotinas como **Boa noite** podem trancar a porta sem abrir o acesso. Destrancar, desarmar alarme e ações semelhantes são tratadas como críticas.

## Prévia

| Visão geral | Confirmação antes de destrancar | Alerta de anomalia |
|:--:|:--:|:--:|
| ![Visão geral](public/previews/dashboard.png) | ![Confirmação de segurança](public/previews/confirmation.png) | ![Alerta demonstrativo](public/previews/anomaly-alert.png) |

> Os dispositivos e eventos exibidos são dados demonstrativos. Configure integrações autorizadas antes de conectar equipamentos reais.

## Arquitetura

- **Interface:** Next.js, React, TypeScript e CSS responsivo.
- **Interpretação offline:** regras explícitas e conservadoras em `lib/command.ts`. Comando ambíguo recebe uma pergunta de esclarecimento, sem execução. O adaptador opcional `lib/llm.ts` só converte para frases permitidas; ele não escolhe entidades nem serviços.
- **API:** rota `/api/command` revalida comandos e bloqueia execução crítica sem confirmação.
- **Mensageria:** MQTT opcional do lado servidor; credenciais ficam fora do navegador.
- **Conector de voz:** Web Speech API quando compatível.

O conector opcional em `lib/home-assistant.ts` usa uma lista fechada de serviços e IDs de entidade configurados no servidor. O mapeamento está explicado em `home-assistant/`. Nenhum token ou serviço privilegiado vem pré-configurado.

## Executar localmente

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. O painel abre no modo demonstrativo sem integrações configuradas. Para testar integrações, configure as variáveis de servidor descritas em `.env.example`.

## Estrutura

```text
app/                 interface e API de comandos
components/          painel interativo
lib/                 interpretação local e MQTT
home-assistant/      notas de integração segura
public/assets/       logo ARA 519
public/previews/     capturas do projeto
```

## Testes

Testes do interpretador local de comandos (destrancar sempre exige confirmação, cenas, ambiguidade sem ação e formas verbais em português):

```bash
npm test
```

## Licença

MIT. Consulte [`LICENSE`](LICENSE).

## Segurança por padrão

- Comando não reconhecido não produz ação.
- A API bloqueia ação marcada como crítica quando não há confirmação.
- Credenciais de Home Assistant e MQTT são somente de servidor.
- Use uma lista restrita de entidades e serviços ao integrar dispositivos reais.
- Um aviso de interface não substitui sensores, alarmes ou controles de acesso certificados.

---

<div align="center">
  **ARA 519** · casa conectada, decisão consciente.
</div>
