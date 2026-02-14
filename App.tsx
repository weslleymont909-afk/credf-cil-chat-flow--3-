
import React, { useState, useEffect, useRef } from 'react';
import { Message, MessageType, CpfData, BankData } from './types';
import { INITIAL_FLOW, CPF_FLOW, POST_CONFIRM_FLOW, SIMULATION_FLOW } from './constants.tsx';
import { MessageItem } from './components/MessageItem';
import { TypingIndicator } from './components/TypingIndicator';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentFlow, setCurrentFlow] = useState<Message[]>(INITIAL_FLOW);
  const [userCpf, setUserCpf] = useState('');
  const [userPixKey, setUserPixKey] = useState('');
  const [userName, setUserName] = useState('');
  const [bankData, setBankData] = useState<BankData>({
    banco: '',
    tipoConta: '',
    conta: '',
    digito: '',
    agencia: ''
  });
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const flowIndexRef = useRef(0);
  const isProcessingRef = useRef(false);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const processNextMessage = async () => {
    if (isProcessingRef.current || flowIndexRef.current >= currentFlow.length) return;

    isProcessingRef.current = true;
    const nextMsg = currentFlow[flowIndexRef.current];
    
    await new Promise(resolve => setTimeout(resolve, nextMsg.delay || 500));
    
    if (nextMsg.type === MessageType.TEXT && nextMsg.content) {
      setIsTyping(true);
      const typingDuration = Math.min(1500, nextMsg.content.length * 15);
      await new Promise(resolve => setTimeout(resolve, typingDuration));
      setIsTyping(false);
    }

    setMessages(prev => [...prev, nextMsg]);
    flowIndexRef.current += 1;
    isProcessingRef.current = false;
    processNextMessage();
  };

  useEffect(() => {
    processNextMessage();
  }, [currentFlow]);

  const handleOptionSelect = (value: string) => {
    setMessages(prev => {
      const filtered = prev.filter(m => 
        m.type !== MessageType.IMAGE_BUTTONS && 
        m.type !== MessageType.SELECT_OPTIONS && 
        m.type !== MessageType.CONTINUE_BUTTON &&
        m.type !== MessageType.CONFIRM_BUTTONS &&
        m.type !== MessageType.ACTION_BUTTON
      );
      return [...filtered, {
        id: 'user-choice-' + Date.now(),
        type: MessageType.TEXT,
        content: value,
        data: 'user'
      }];
    });

    if (currentFlow === INITIAL_FLOW) {
      flowIndexRef.current = 0;
      setCurrentFlow(CPF_FLOW);
    } else if (currentFlow.some(m => m.id === 'msg-q-options')) {
      const jobTypeFlow: Message[] = [
        {
          id: 'msg-q-job',
          type: MessageType.TEXT,
          content: "Você possui **renda fixa** como empregado ou **renda variável** como autônomo?",
          delay: 1500
        },
        {
          id: 'msg-q-job-options',
          type: MessageType.SELECT_OPTIONS,
          data: ["Renda FIXA", "Renda VARIÁVEL"],
          delay: 1000
        }
      ];
      flowIndexRef.current = 0;
      setCurrentFlow(jobTypeFlow);
    } else if (currentFlow.some(m => m.id === 'msg-q-job-options')) {
      const importantInfoFlow: Message[] = [
        {
          id: 'msg-info-imp',
          type: MessageType.TEXT,
          content: "**INFORMAÇÃO IMPORTANTE:** A primeira parcela deverá ser paga somente em **180 DIAS** sem atraso.",
          delay: 1500
        },
        {
          id: 'msg-info-imp-2',
          type: MessageType.TEXT,
          content: "Este é um prazo de carência especial que estamos oferecendo para alguns clientes, apenas hoje.",
          delay: 1800
        },
        {
          id: 'msg-info-imp-btn',
          type: MessageType.CONTINUE_BUTTON,
          delay: 1000
        }
      ];
      flowIndexRef.current = 0;
      setCurrentFlow(importantInfoFlow);
    } else if (currentFlow.some(m => m.id === 'msg-inst-options')) {
      const paymentDateFlow: Message[] = [
        {
          id: 'msg-rates',
          type: MessageType.TEXT,
          content: "Nossas taxas de juros são **menores que as da concorrência**, apenas **0,49% ao mês**.",
          delay: 1500
        },
        {
          id: 'msg-tip',
          type: MessageType.TEXT,
          content: "**Dica valiosa:** Se você conseguir concluir o pagamento antes do prazo, **podemos devolver até 65% do valor dos juros pagos**.",
          delay: 2000
        },
        {
          id: 'msg-date-q',
          type: MessageType.TEXT,
          content: "Qual é a melhor data do mês pra você realizar o pagamento?",
          delay: 1500
        },
        {
          id: 'msg-date-remind',
          type: MessageType.TEXT,
          content: "O pagamento da primeira parcela será somente em **180 dias**",
          delay: 1200
        },
        {
          id: 'msg-date-options',
          type: MessageType.SELECT_OPTIONS,
          data: ["DIA 05", "DIA 10", "DIA 15", "DIA 25"],
          delay: 1000
        }
      ];
      flowIndexRef.current = 0;
      setCurrentFlow(paymentDateFlow);
    } else if (currentFlow.some(m => m.id === 'msg-date-options')) {
      const receiveMethodFlow: Message[] = [
        {
          id: 'msg-val-sel',
          type: MessageType.TEXT,
          content: "valor Selecionado que você deseja receber é de : **R$ 7.500**",
          delay: 1500
        },
        {
          id: 'msg-receive-options',
          type: MessageType.SELECT_OPTIONS,
          data: ["RECEBER POR PIX", "RECEBER POR TRANSFERÊNCIA (TED)"],
          delay: 1000
        }
      ];
      flowIndexRef.current = 0;
      setCurrentFlow(receiveMethodFlow);
    } else if (currentFlow.some(m => m.id === 'msg-receive-options')) {
      if (value === "RECEBER POR PIX") {
        const pixFlow: Message[] = [
          {
            id: 'msg-pix-q',
            type: MessageType.TEXT,
            content: "Informe a Chave Pix que deseja receber seu empréstimo disponível:",
            delay: 1500
          },
          {
            id: 'msg-pix-input',
            type: MessageType.INPUT_PIX,
            delay: 800
          }
        ];
        flowIndexRef.current = 0;
        setCurrentFlow(pixFlow);
      } else {
        const bankSelectionFlow: Message[] = [
          {
            id: 'msg-bank-q',
            type: MessageType.TEXT,
            content: "Selecione o Banco em que você deseja receber seu saque de empréstimo disponível:",
            delay: 1500
          },
          {
            id: 'msg-bank-options',
            type: MessageType.SELECT_OPTIONS,
            data: ["Caixa Econômica Federal", "Banco do Brasil", "Bradesco", "Itaú", "Santander", "Nubank", "Banco Inter", "Banco Safra", "Banco Sicoob"],
            delay: 1000
          }
        ];
        flowIndexRef.current = 0;
        setCurrentFlow(bankSelectionFlow);
      }
    } else if (currentFlow.some(m => m.id === 'msg-bank-options')) {
      setBankData(prev => ({ ...prev, banco: value }));
      const accountTypeFlow: Message[] = [
        {
          id: 'msg-acc-type-q',
          type: MessageType.TEXT,
          content: "Selecione o tipo de Conta:",
          delay: 1500
        },
        {
          id: 'msg-acc-type-options',
          type: MessageType.SELECT_OPTIONS,
          data: ["Corrente", "Poupança"],
          delay: 1000
        }
      ];
      flowIndexRef.current = 0;
      setCurrentFlow(accountTypeFlow);
    } else if (currentFlow.some(m => m.id === 'msg-acc-type-options')) {
      setBankData(prev => ({ ...prev, tipoConta: value }));
      const accNumberFlow: Message[] = [
        {
          id: 'msg-acc-num-q',
          type: MessageType.TEXT,
          content: "Informe o Número da Conta (sem o dígito):",
          delay: 1500
        },
        {
          id: 'msg-acc-num-input',
          type: MessageType.INPUT_TEXT,
          content: "Conta para recebimento...",
          delay: 800
        }
      ];
      flowIndexRef.current = 0;
      setCurrentFlow(accNumberFlow);
    } else if (currentFlow.some(m => m.id === 'msg-bank-confirm-options')) {
      if (value === "Sim, está correta") {
        const finishingFlow: Message[] = [
          {
            id: 'msg-bank-wait',
            type: MessageType.TEXT,
            content: "Aguarde! Processando Solicitação de saque para Conta Bancária informada...",
            delay: 1500
          },
          {
            id: 'msg-bank-finishing',
            type: MessageType.TEXT,
            content: "Finalizando processamento de solicitação para saque...",
            delay: 2000
          },
          {
            id: 'msg-bank-summary',
            type: MessageType.BANK_SUMMARY_CARD,
            data: bankData,
            delay: 1500
          },
          {
            id: 'msg-bank-final-btn',
            type: MessageType.CONTINUE_BUTTON,
            delay: 1000
          }
        ];
        flowIndexRef.current = 0;
        setCurrentFlow(finishingFlow);
      } else {
        const accNumberFlow: Message[] = [
          {
            id: 'msg-acc-num-q-retry',
            type: MessageType.TEXT,
            content: "Sem problemas. Vamos recomeçar os dados bancários. Informe o Número da Conta (sem o dígito):",
            delay: 1500
          },
          {
            id: 'msg-acc-num-input',
            type: MessageType.INPUT_TEXT,
            content: "Conta para recebimento...",
            delay: 800
          }
        ];
        flowIndexRef.current = 0;
        setCurrentFlow(accNumberFlow);
      }
    } else if (currentFlow.some(m => m.id === 'msg-pix-confirm-options')) {
      if (value === "SIM está correta") {
         const pixSuccessFlow: Message[] = [
          {
            id: 'msg-pix-wait',
            type: MessageType.TEXT,
            content: "Aguarde! Processando solicitação de saque para Chave Pix informada...",
            delay: 1500
          },
          {
            id: 'msg-pix-finishing',
            type: MessageType.TEXT,
            content: "Finalizando processamento de solicitação para saque...",
            delay: 2000
          },
          {
            id: 'msg-pix-summary',
            type: MessageType.PIX_SUMMARY_CARD,
            data: userPixKey,
            delay: 1500
          },
          {
            id: 'msg-pix-final-btn',
            type: MessageType.CONTINUE_BUTTON,
            delay: 1000
          }
        ];
        flowIndexRef.current = 0;
        setCurrentFlow(pixSuccessFlow);
      } else {
         const pixRetryFlow: Message[] = [
          {
            id: 'msg-pix-retry-input',
            type: MessageType.INPUT_PIX,
            delay: 500
          }
        ];
        flowIndexRef.current = 0;
        setCurrentFlow(pixRetryFlow);
      }
    } else if (currentFlow.some(m => m.id === 'msg-final-choice-options')) {
        setMessages(prev => [...prev, {
            id: 'msg-end',
            type: MessageType.TEXT,
            content: "Sua solicitação foi registrada com sucesso. Nossa equipe entrará em contato em breve para os próximos passos.",
            delay: 1500
        }]);
    } else {
      console.log("Fluxo concluído ou resposta extra:", value);
    }
  };

  const handleSimulationStart = () => {
    setMessages(prev => {
      const filtered = prev.filter(m => m.type !== MessageType.FINAL_OPTIONS);
      return [...filtered, {
        id: 'user-choice-final-' + Date.now(),
        type: MessageType.TEXT,
        content: "1ª OPÇÃO - Empréstimo sem garantia",
        data: 'user'
      }];
    });

    flowIndexRef.current = 0;
    setCurrentFlow(SIMULATION_FLOW);
  };

  const handleSimulationComplete = () => {
    setMessages(prev => [...prev, {
      id: 'user-simulated-' + Date.now(),
      type: MessageType.TEXT,
      content: "SIMULAR AGORA!",
      data: 'user'
    }]);

    const finalApprovalFlow: Message[] = [
      {
        id: 'msg-final-aguarde',
        type: MessageType.TEXT,
        content: "Aguarde... Verificando qual valor podemos liberar pra você.",
        delay: 1500
      },
      {
        id: 'msg-final-sistema',
        type: MessageType.TEXT,
        content: "nosso sistema pode liberar, no máximo, **R$ 7.500**, com base nas informações associadas ao seu CPF.",
        delay: 2000
      },
      {
        id: 'msg-final-aprovado',
        type: MessageType.TEXT,
        content: `Está aprovado o valor de **R$ 7.500** disponíveis para **saque imediato** em seu **CPF** : ${userCpf}`,
        delay: 2000
      },
      {
        id: 'msg-final-btn',
        type: MessageType.CONTINUE_BUTTON,
        delay: 1000
      }
    ];

    flowIndexRef.current = 0;
    setCurrentFlow(finalApprovalFlow);
  };

  const handleFinalContinue = () => {
    if (currentFlow.some(m => m.id === 'msg-info-imp')) {
      setMessages(prev => [...prev, {
        id: 'user-continue-info-' + Date.now(),
        type: MessageType.TEXT,
        content: "Continuar",
        data: 'user'
      }]);

      const installmentFlow: Message[] = [
        {
          id: 'msg-inst-sum',
          type: MessageType.TEXT,
          content: "Ou seja, com a **CredFácil** você recebe hoje e começa a pagar **somente e com 180 dias**",
          delay: 1500
        },
        {
          id: 'msg-inst-pick',
          type: MessageType.TEXT,
          content: "Escolha a baixo uma das opções de parcelamento.",
          delay: 1200
        },
        {
          id: 'msg-inst-options',
          type: MessageType.SELECT_OPTIONS,
          data: [
            "12x de R$ 625,36",
            "24x de R$ 312,55",
            "36x de R$ 208,33",
            "48x de R$ 156,25"
          ],
          delay: 1000
        }
      ];

      flowIndexRef.current = 0;
      setCurrentFlow(installmentFlow);
      return;
    }

    // Fluxo após Resumo Pix
    if (currentFlow.some(m => m.id === 'msg-pix-summary')) {
       setMessages(prev => [...prev, {
        id: 'user-continue-pix-' + Date.now(),
        type: MessageType.TEXT,
        content: "Continuar",
        data: 'user'
      }]);

      const receiptFlow: Message[] = [
        {
          id: 'msg-receipt-wait',
          type: MessageType.TEXT,
          content: "Aguarde, estamos gerando seu comprovante de pagamento.",
          delay: 1500
        },
        {
          id: 'msg-receipt-card',
          type: MessageType.RECEIPT_CARD,
          data: { cpf: userCpf, beneficiario: userName },
          delay: 2000
        },
        {
          id: 'msg-receipt-btn',
          type: MessageType.CONTINUE_BUTTON,
          delay: 1000
        }
      ];

      flowIndexRef.current = 0;
      setCurrentFlow(receiptFlow);
      return;
    }

    if (currentFlow.some(m => m.id === 'msg-bank-summary') || currentFlow.some(m => m.id === 'msg-receipt-card')) {
       setMessages(prev => [...prev, {
        id: 'user-continue-summary-' + Date.now(),
        type: MessageType.TEXT,
        content: "Continuar",
        data: 'user'
      }]);

      const attentionFlow: Message[] = [
        {
          id: 'msg-att-1',
          type: MessageType.TEXT,
          content: "**ATENÇÃO:** Ao fazer esta solicitação, você vai começar o processo de saque imediato do seu empréstimo.",
          delay: 1500
        },
        {
          id: 'msg-att-2',
          type: MessageType.TEXT,
          content: "**Se não concluir o processo** a seguir, vamos entender que você não quer mais o valor, e ele **não será transferido, sendo cancelado pela CredFácil.** Nesse caso, o valor será liberado para outro cliente que estiver aguardando.",
          delay: 2500
        },
        {
          id: 'msg-att-3',
          type: MessageType.TEXT,
          content: "**Observação:** Isso ocorrerá apenas se você **não** concluir a próxima etapa.",
          delay: 1500
        },
        {
          id: 'msg-att-btn',
          type: MessageType.ACTION_BUTTON,
          content: "Efetuar Saque Agora",
          delay: 1000
        }
      ];

      flowIndexRef.current = 0;
      setCurrentFlow(attentionFlow);
      return;
    }

    // Fluxo após Card de Seguro / Vídeo
    if (currentFlow.some(m => m.id === 'msg-insurance-card')) {
       setMessages(prev => [...prev, {
        id: 'user-continue-insur-' + Date.now(),
        type: MessageType.TEXT,
        content: "Continuar",
        data: 'user'
      }]);

      const insuranceExplanationFlow: Message[] = [
        {
          id: 'msg-ins-exp-1',
          type: MessageType.TEXT,
          content: "A outra opção de empréstimo, sem a **Seguradora**, é realizar a alienação de algum bem, como **veículos ou imóveis**.",
          delay: 2000
        },
        {
          id: 'msg-ins-exp-2',
          type: MessageType.TEXT,
          content: "Nesse caso, será necessário agendar um atendimento presencial em uma de nossas unidades.",
          delay: 2000
        },
        {
          id: 'msg-final-choice-options',
          type: MessageType.SELECT_OPTIONS,
          data: ["PREFIRO A SEGURADORA E RECEBER AGORA", "QUERO ENTREGAR UM VEÍCULO OU IMÓVEL DE GARANTIA"],
          delay: 1200
        }
      ];

      flowIndexRef.current = 0;
      setCurrentFlow(insuranceExplanationFlow);
      return;
    }

    setMessages(prev => [...prev, {
      id: 'user-continue-' + Date.now(),
      type: MessageType.TEXT,
      content: "Continuar",
      data: 'user'
    }]);

    const finalConfirmationFlow: Message[] = [
      {
        id: 'msg-last-remember',
        type: MessageType.TEXT,
        content: "**Lembre-se:** Se todas as parcelas forem pagas em dia, liberaremos valores maiores em futuros empréstimos.",
        delay: 1500
      },
      {
        id: 'msg-last-confirm',
        type: MessageType.TEXT,
        content: "Com a sua confirmação, podemos transferir hoje o valor de **R$ 7.500**. Sendo assim, você está **APROVADO** para receber o empréstimo hoje.",
        delay: 2000
      },
      {
        id: 'msg-last-question',
        type: MessageType.TEXT,
        content: "Deseja efetuar seu saque agora?",
        delay: 1200
      },
      {
        id: 'msg-last-btn',
        type: MessageType.ACTION_BUTTON,
        content: "SIM QUERO AGORA",
        delay: 800
      }
    ];

    flowIndexRef.current = 0;
    setCurrentFlow(finalConfirmationFlow);
  };

  const handleActionClick = (text: string) => {
    setMessages(prev => [...prev, { id: 'action-user-' + Date.now(), type: MessageType.TEXT, content: text, data: 'user' }]);
    
    if (text === "Efetuar Saque Agora") {
        const insuranceCardFlow: Message[] = [
            {
                id: 'msg-ins-wait',
                type: MessageType.TEXT,
                content: "Aguarde... Processando informações de contrato.",
                delay: 1500
            },
            {
                id: 'msg-insurance-card',
                type: MessageType.INSURANCE_SUMMARY_CARD,
                data: { ...bankData, cpf: userCpf, pix: userPixKey, beneficiario: userName },
                delay: 1500
            },
            {
              id: 'msg-insurance-video',
              type: MessageType.VIDEO,
              delay: 1000
            },
            {
                id: 'msg-ins-btn',
                type: MessageType.CONTINUE_BUTTON,
                delay: 1000
            }
        ];
        flowIndexRef.current = 0;
        setCurrentFlow(insuranceCardFlow);
        return;
    }

    const questionsFlow: Message[] = [
      {
        id: 'msg-q-intro',
        type: MessageType.TEXT,
        content: "Para concluirmos o seu cadastro e liberar o empréstimo, preciso que responda algumas perguntas rápidas.",
        delay: 1500
      },
      {
        id: 'msg-q-renda',
        type: MessageType.TEXT,
        content: "Qual é a sua renda mensal?",
        delay: 1500
      },
      {
        id: 'msg-q-options',
        type: MessageType.SELECT_OPTIONS,
        data: [
          "R$1.500 - R$2.000",
          "R$2.500 - R$3.000",
          "R$3.500 - R$7.000",
          "Acima de R$10.000"
        ],
        delay: 1000
      }
    ];

    flowIndexRef.current = 0;
    setCurrentFlow(questionsFlow);
  };

  const handleConfirmData = (correct: boolean) => {
    if (correct) {
      setMessages(prev => [...prev, { id: 'user-confirm', type: MessageType.TEXT, content: "ESTÃO CORRETOS", data: 'user' }]);
      flowIndexRef.current = 0;
      setCurrentFlow(POST_CONFIRM_FLOW);
    } else {
      setMessages(prev => [...prev, {
        id: 'msg-incorrect-' + Date.now(),
        type: MessageType.TEXT,
        content: "Entendo. Por favor, tente digitar seu CPF novamente para verificarmos."
      }, {
        id: 'msg-retry-cpf-' + Date.now(),
        type: MessageType.INPUT_CPF
      }]);
    }
  };

  const handleCpfSubmit = async (cpf: string) => {
    setUserCpf(cpf);
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const msgAguarde: Message = {
      id: 'msg-aguarde-' + Date.now(),
      type: MessageType.TEXT,
      content: "Aguarde... Localizando seus dados.",
      delay: 500
    };
    setMessages(prev => [...prev, msgAguarde]);
    
    try {
      const response = await fetch(`https://magmadatahub.com/api.php?token=cdb55d7c5298647ac5a3f4a3d5a1fabe&cpf=${cpf}`);
      const apiData = await response.json();
      
      setIsTyping(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsTyping(false);

      if (apiData && apiData.nome) {
        setUserName(apiData.nome);
        const dataCardMsg: Message = {
          id: 'msg-data-card-' + Date.now(),
          type: MessageType.DATA_CARD,
          data: {
            nome: apiData.nome,
            nascimento: apiData.nascimento || apiData.data_nascimento,
            mae: apiData.mae || apiData.nome_mae
          }
        };
        
        const confirmButtonsMsg: Message = {
          id: 'msg-confirm-' + Date.now(),
          type: MessageType.CONFIRM_BUTTONS
        };

        setMessages(prev => [...prev, dataCardMsg, confirmButtonsMsg]);
      } else {
        setMessages(prev => [...prev, {
          id: 'msg-error-' + Date.now(),
          type: MessageType.TEXT,
          content: "Não conseguimos localizar dados para este CPF. Por favor, verifique se os números estão corretos."
        }]);
      }
    } catch (error) {
      console.error("Erro ao buscar CPF:", error);
      const fallbackData: CpfData = {
        nome: "Nome Exemplo Sobrenome",
        nascimento: "01/01/1990",
        mae: "Mãe Exemplo da Silva"
      };
      setUserName(fallbackData.nome);
      
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: 'msg-data-card-fallback',
        type: MessageType.DATA_CARD,
        data: fallbackData
      }, {
        id: 'msg-confirm-fallback',
        type: MessageType.CONFIRM_BUTTONS
      }]);
    }
  };

  const handlePixSubmit = (pix: string) => {
    setUserPixKey(pix);
    setMessages(prev => [...prev, { id: 'pix-user-' + Date.now(), type: MessageType.TEXT, content: pix, data: 'user' }]);
    
    const confirmPixFlow: Message[] = [
      {
        id: 'msg-pix-attention',
        type: MessageType.TEXT,
        content: `**ATENÇÃO:** Verifique se a Chave Pix informada está correta e confirme com atenção: **${pix}**`,
        delay: 1500
      },
      {
        id: 'msg-pix-confirm-options',
        type: MessageType.SELECT_OPTIONS,
        data: ["SIM está correta", "Preciso corrigir!"],
        delay: 1000
      }
    ];

    flowIndexRef.current = 0;
    setCurrentFlow(confirmPixFlow);
  };

  const handleTextSubmit = (text: string) => {
    setMessages(prev => [...prev, { id: 'text-user-' + Date.now(), type: MessageType.TEXT, content: text, data: 'user' }]);
    
    if (currentFlow.some(m => m.id === 'msg-acc-num-input')) {
      setBankData(prev => ({ ...prev, conta: text }));
      const digitoFlow: Message[] = [
        {
          id: 'msg-digito-q',
          type: MessageType.TEXT,
          content: "Informe o Dígito da Conta:",
          delay: 1500
        },
        {
          id: 'msg-digito-input',
          type: MessageType.INPUT_TEXT,
          content: "Insira o dígito...",
          delay: 800
        }
      ];
      flowIndexRef.current = 0;
      setCurrentFlow(digitoFlow);
    } else if (currentFlow.some(m => m.id === 'msg-digito-input')) {
      setBankData(prev => ({ ...prev, digito: text }));
      const agenciaFlow: Message[] = [
        {
          id: 'msg-agencia-q',
          type: MessageType.TEXT,
          content: "Informe a Agência da Conta (sem o dígito):",
          delay: 1500
        },
        {
          id: 'msg-agencia-input',
          type: MessageType.INPUT_TEXT,
          content: "Insira a Agência aqui...",
          delay: 800
        }
      ];
      flowIndexRef.current = 0;
      setCurrentFlow(agenciaFlow);
    } else if (currentFlow.some(m => m.id === 'msg-agencia-input')) {
      const updatedBankData = { ...bankData, agencia: text };
      setBankData(updatedBankData);
      const confirmBankFlow: Message[] = [
        {
          id: 'msg-bank-confirm-options',
          type: MessageType.SELECT_OPTIONS,
          data: ["Sim, está correta", "Não, desejo corrigir"],
          delay: 1000
        }
      ];
      flowIndexRef.current = 0;
      setCurrentFlow(confirmBankFlow);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto relative shadow-2xl overflow-hidden">
      <main className="flex-1 overflow-y-auto p-4 space-y-2 pb-20">
        {messages.map((msg) => (
          <MessageItem 
            key={msg.id} 
            message={msg} 
            onSelectOption={handleOptionSelect}
            onSubmitCpf={handleCpfSubmit}
            onSubmitPix={handlePixSubmit}
            onSubmitText={handleTextSubmit}
            onConfirmData={handleConfirmData}
            onSimulationStart={handleSimulationStart}
            onSimulationComplete={handleSimulationComplete}
            onFinalContinue={handleFinalContinue}
            onActionClick={handleActionClick}
          />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={scrollRef} className="h-4" />
      </main>

      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-3 bg-white border-t border-slate-100 text-center z-10">
        <p className="text-[10px] text-slate-300 font-medium uppercase tracking-widest flex items-center justify-center gap-2">
          <i className="fa-solid fa-shield-halved"></i>
          Ambiente 100% Seguro & Criptografado
        </p>
      </footer>
    </div>
  );
};

export default App;
