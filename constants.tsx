
import { MessageType, Message } from './types';

export const ASSETS = {
  BANNER: "https://storage.atendimentoonlinebr.site/typebot/public/workspaces/cml2v24kb0003ub09paufze2l/typebots/cml8mo6f30001vod837tpvfup/blocks/jcxu4xnk8h760q7evdcuewq9?v=1770247328390",
  AVATAR: "https://storage.atendimentoonlinebr.site/typebot/public/workspaces/cml2v24kb0003ub09paufze2l/typebots/cml8ojnaw0004vod8tfddxlvy/hostAvatar?v=1770254152380",
  BTN_NEGATIVADO: "https://i.ibb.co/XLWbHHb/CRED-NEGATIVO.png",
  BTN_FISICA: "https://i.ibb.co/vh5cbLN/CRE-DITOS.png",
  BTN_JURIDICA: "https://i.ibb.co/q5C3pDW/CRE-DITOS-1.png",
  LOGO_CARD: "https://i.postimg.cc/hPh0SN8W/logo-credfacil-colorido.png",
  SUCCESS_IMG: "https://i.ibb.co/68vKqFk/congratulations.png",
  EMBED_URL: "https://precious-souffle-c44e91.netlify.app/"
};

export const INITIAL_FLOW: Message[] = [
  {
    id: 'msg-0',
    type: MessageType.BANNER,
    delay: 500
  },
  {
    id: 'msg-1',
    type: MessageType.TEXT,
    content: "Olá, me chamo **Fernanda** vou ser bem direta com você. Em menos de 2 minutos, você vai descobrir se **tem chance real de ser aprovado** e, se for o caso, **ver como receber o valor ainda hoje**.",
    delay: 2000
  },
  {
    id: 'msg-2',
    type: MessageType.TEXT,
    content: "esse processo é rápido e seguro. Suas respostas não afetam seu score e servem apenas para verificar se você se encaixa nos critérios de aprovação.",
    delay: 1800
  },
  {
    id: 'msg-3',
    type: MessageType.TEXT,
    content: "mais de 8 mil pessoas já passaram por esse processo e hoje conseguiram dinheiro para organizar as contas.",
    delay: 2200
  },
  {
    id: 'msg-4',
    type: MessageType.TEXT,
    content: "você está a poucos passos de saber se é aprovado. responda com atenção para liberar o próximo passo.",
    delay: 1500
  },
  {
    id: 'msg-5',
    type: MessageType.IMAGE_BUTTONS,
    delay: 1000
  }
];

export const CPF_FLOW: Message[] = [
  {
    id: 'msg-6',
    type: MessageType.TEXT,
    content: "Vamos fazer uma verificação rápida para definir o **valor de crédito** que podemos liberar para você na hora.",
    delay: 1500
  },
  {
    id: 'msg-7',
    type: MessageType.TEXT,
    content: "Digite somente os números do seu **CPF** para análise do valor do crédito.",
    delay: 1500
  },
  {
    id: 'msg-8',
    type: MessageType.INPUT_CPF,
    delay: 800
  }
];

export const POST_CONFIRM_FLOW: Message[] = [
  {
    id: 'msg-9',
    type: MessageType.TEXT,
    content: "Dados encontrados com sucesso!",
    delay: 1000
  },
  {
    id: 'msg-10',
    type: MessageType.TEXT,
    content: "Iniciando atendimento",
    delay: 1200
  },
  {
    id: 'msg-11',
    type: MessageType.TEXT,
    content: "Aguarde... Verificando qual valor podemos liberar pra você.",
    delay: 1800
  },
  {
    id: 'msg-12',
    type: MessageType.TEXT,
    content: "Temos algumas opções de crédito liberadas para você!",
    delay: 1500
  },
  {
    id: 'msg-13',
    type: MessageType.TEXT,
    content: "Confira abaixo:",
    delay: 1000
  },
  {
    id: 'msg-14',
    type: MessageType.TEXT,
    content: "Na primeira opção, você realiza tudo agora mesmo, e transferimos o valor imediatamente, ainda hoje.",
    delay: 2000
  },
  {
    id: 'msg-15',
    type: MessageType.TEXT,
    content: "Na segunda opção, será necessário comparecer a uma de nossas agências físicas com seus documentos e comprovação de renda ou propriedade de bens.",
    delay: 2500
  },
  {
    id: 'msg-16',
    type: MessageType.TEXT,
    content: "Selecione a opção desejada:",
    delay: 1200
  },
  {
    id: 'msg-17',
    type: MessageType.FINAL_OPTIONS,
    delay: 1000
  }
];

export const SIMULATION_FLOW: Message[] = [
  {
    id: 'msg-iframe',
    type: MessageType.IFRAME,
    delay: 500
  },
  {
    id: 'msg-success-approval',
    type: MessageType.TEXT,
    content: "**Parabéns!** Seu nome está aprovado!",
    delay: 10000
  },
  {
    id: 'msg-instr-approval',
    type: MessageType.TEXT,
    content: "Escolha o valor do empréstimo desejado deslizando a barra da esquerda para a direita.",
    delay: 1000
  },
  {
    id: 'msg-loan-simulator',
    type: MessageType.LOAN_SIMULATOR,
    delay: 1000
  }
];
