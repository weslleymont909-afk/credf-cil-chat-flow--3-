import React, { useState, useEffect, useMemo } from 'react';
import { Message, MessageType, CpfData, BankData } from '../types';
import { ASSETS } from '../constants';

// FIX: Use a constant for the custom element name to avoid breaking the global JSX.IntrinsicElements namespace
const WistiaPlayer = 'wistia-player' as any;

interface MessageItemProps {
  message: Message;
  onSelectOption?: (value: string) => void;
  onSubmitCpf?: (cpf: string) => void;
  onSubmitPix?: (pix: string) => void;
  onSubmitText?: (text: string) => void;
  onConfirmData?: (correct: boolean) => void;
  onSimulationStart?: () => void;
  onSimulationComplete?: () => void;
  onFinalContinue?: () => void;
  onActionClick?: (content: string) => void;
}

export const MessageItem: React.FC<MessageItemProps> = ({ 
  message, 
  onSelectOption, 
  onSubmitCpf, 
  onSubmitPix,
  onSubmitText,
  onConfirmData, 
  onSimulationStart,
  onSimulationComplete,
  onFinalContinue,
  onActionClick
}) => {
  const [inputValue, setInputValue] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [hasSelected, setHasSelected] = useState(false);

  // Memoize date and time for the receipt so they don't change on re-renders of the same card
  const receiptTimestamp = useMemo(() => {
    const now = new Date();
    return {
      date: now.toLocaleDateString('pt-BR'),
      time: now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };
  }, []);

  // Estados para o simulador
  const [loanValue, setLoanValue] = useState(10000);

  const formatText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const handleCpfSubmit = () => {
    if (inputValue.replace(/\D/g, '').length === 11 && !isSubmitted) {
      setIsSubmitted(true);
      onSubmitCpf?.(inputValue);
    }
  };

  const handlePixSubmit = () => {
    if (inputValue.trim().length > 0 && !isSubmitted) {
      setIsSubmitted(true);
      onSubmitPix?.(inputValue);
    }
  };

  const handleTextSubmit = () => {
    if (inputValue.trim().length > 0 && !isSubmitted) {
      setIsSubmitted(true);
      onSubmitText?.(inputValue);
    }
  };

  if (message.type === MessageType.BANNER) {
    return (
      <div className="w-full mb-4 message-enter overflow-hidden rounded-xl shadow-md">
        <img 
          src={ASSETS.BANNER} 
          alt="Banner CredFácil" 
          className="w-full h-auto object-cover"
        />
      </div>
    );
  }

  if (message.type === MessageType.TEXT) {
    const isUser = message.data === 'user';
    
    if (isUser) {
      return (
        <div className="flex justify-end mb-4 message-enter">
          <div className="bg-[#00c853] px-5 py-3 rounded-2xl rounded-tr-none shadow-md max-w-[85%] text-white text-[15px] font-bold">
            {message.content}
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-start gap-2 mb-4 message-enter">
        <img 
          src={ASSETS.AVATAR} 
          alt="Fernanda" 
          className="w-8 h-8 rounded-full shadow-sm border border-slate-100 object-cover flex-shrink-0"
        />
        <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] text-slate-700 text-[15px] leading-relaxed">
          {formatText(message.content || '')}
        </div>
      </div>
    );
  }

  if (message.type === MessageType.IMAGE_BUTTONS) {
    if (hasSelected) return null;

    const buttonClass = "w-[65%] flex flex-col transition-transform active:scale-95 hover:brightness-95 focus:outline-none overflow-hidden rounded-xl shadow-sm border border-emerald-100";
    const valueBadgeClass = "bg-[#00c853] text-white text-center py-2 text-[13px] font-black uppercase tracking-tight";

    const handleSelect = (value: string) => {
      setHasSelected(true);
      onSelectOption?.(value);
    };

    return (
      <div className="w-full flex flex-col items-end gap-4 mb-8 message-enter">
        <button onClick={() => handleSelect("R$ 2.000 ATÉ R$ 6.500")} className={buttonClass}>
          <img src={ASSETS.BTN_NEGATIVADO} alt="Negativados" className="w-full h-auto" />
          <div className={valueBadgeClass}>R$ 2.000 ATÉ R$ 6.500</div>
        </button>
        <button onClick={() => handleSelect("R$ 3.000 ATÉ R$ 15.500")} className={buttonClass}>
          <img src={ASSETS.BTN_FISICA} alt="Física" className="w-full h-auto" />
          <div className={valueBadgeClass}>R$ 3.000 ATÉ R$ 15.500</div>
        </button>
        <button onClick={() => handleSelect("R$ 8.700 ATÉ R$ 35.000")} className={buttonClass}>
          <img src={ASSETS.BTN_JURIDICA} alt="Jurídica" className="w-full h-auto" />
          <div className={valueBadgeClass}>R$ 8.700 ATÉ R$ 35.000</div>
        </button>
      </div>
    );
  }

  if (message.type === MessageType.INPUT_CPF) {
    const isActive = inputValue.length === 11 && !isSubmitted;
    return (
      <div className="w-full flex justify-end mb-8 message-enter">
        <div className={`w-[85%] bg-white rounded-2xl p-4 shadow-md border border-slate-100 flex items-center gap-2 transition-opacity ${isSubmitted ? 'opacity-70' : ''}`}>
          <input 
            type="tel" 
            placeholder="Digite seu CPF"
            value={inputValue}
            disabled={isSubmitted}
            onChange={(e) => setInputValue(e.target.value.replace(/\D/g, '').slice(0, 11))}
            onKeyDown={(e) => e.key === 'Enter' && handleCpfSubmit()}
            className="flex-1 bg-transparent outline-none text-slate-600 placeholder:text-slate-300 font-medium disabled:cursor-not-allowed"
          />
          <button 
            onClick={handleCpfSubmit}
            disabled={!isActive}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm transition-all ${isActive ? 'bg-[#00c853] active:scale-90' : 'bg-slate-200 cursor-not-allowed'}`}
          >
            <i className="fa-solid fa-paper-plane text-sm"></i>
          </button>
        </div>
      </div>
    );
  }

  if (message.type === MessageType.INPUT_PIX || message.type === MessageType.INPUT_TEXT) {
    const isActive = inputValue.trim().length > 0 && !isSubmitted;
    return (
      <div className="w-full flex justify-end mb-8 message-enter">
        <div className={`w-[85%] bg-white rounded-2xl p-4 shadow-md border border-slate-100 flex items-center gap-2 transition-opacity ${isSubmitted ? 'opacity-70' : ''}`}>
          <input 
            type="text" 
            placeholder={message.content || "Digite aqui..."}
            value={inputValue}
            disabled={isSubmitted}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (message.type === MessageType.INPUT_PIX ? handlePixSubmit() : handleTextSubmit())}
            className="flex-1 bg-transparent outline-none text-slate-600 placeholder:text-slate-300 font-medium disabled:cursor-not-allowed"
          />
          <button 
            onClick={message.type === MessageType.INPUT_PIX ? handlePixSubmit : handleTextSubmit}
            disabled={!isActive}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm transition-all ${isActive ? 'bg-[#00c853] active:scale-90' : 'bg-slate-200 cursor-not-allowed'}`}
          >
            <i className="fa-solid fa-paper-plane text-sm"></i>
          </button>
        </div>
      </div>
    );
  }

  if (message.type === MessageType.DATA_CARD && message.data) {
    const data: CpfData = message.data;
    return (
      <div className="w-full flex justify-end mb-4 message-enter">
        <div className="w-[85%] bg-white rounded-3xl overflow-hidden shadow-lg border-2 border-emerald-400">
          <div className="p-6 flex flex-col items-center text-center">
            <div className="w-32 mb-2">
               <img src={ASSETS.LOGO_CARD} alt="CredFácil" className="w-full h-auto" />
            </div>
            <div className="text-emerald-500 text-3xl mb-2"><i className="fa-solid fa-circle-check"></i></div>
            <h3 className="text-emerald-600 font-bold text-lg mb-4">Dados encontrados com sucesso</h3>
            
            <div className="w-full space-y-3 text-left">
              <div>
                <span className="text-slate-400 text-xs font-bold uppercase block mb-1">Nome:</span>
                <span className="text-slate-700 font-bold text-sm block leading-tight">{data.nome}</span>
              </div>
              
              {data.nascimento && (
                <>
                  <div className="h-[1px] bg-slate-100 w-full" />
                  <div>
                    <span className="text-slate-400 text-xs font-bold uppercase block mb-1">Data de nascimento:</span>
                    <span className="text-slate-700 font-bold text-sm block leading-tight">{data.nascimento}</span>
                  </div>
                </>
              )}

              {data.mae && (
                <>
                  <div className="h-[1px] bg-slate-100 w-full" />
                  <div>
                    <span className="text-slate-400 text-xs font-bold uppercase block mb-1">Nome da Mãe:</span>
                    <span className="text-slate-700 font-bold text-sm block leading-tight">{data.mae}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (message.type === MessageType.BANK_SUMMARY_CARD && message.data) {
    const data: BankData = message.data;
    return (
      <div className="w-full flex justify-end mb-4 message-enter">
        <div className="w-[85%] bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 p-6">
          <h3 className="text-emerald-600 font-black text-lg mb-6 uppercase tracking-tight">Parabéns!</h3>
          <p className="text-slate-500 text-sm font-medium mb-6">
            A sua solicitação de saque foi aprovada para a Conta Bancária cadastrada:
          </p>
          
          <div className="w-full space-y-3 text-left">
            <div className="flex flex-col border-b border-slate-50 pb-2">
              <span className="text-slate-400 text-xs font-bold uppercase">Banco: {data.banco}</span>
            </div>
            <div className="flex flex-col border-b border-slate-50 pb-2">
              <span className="text-slate-400 text-xs font-bold uppercase">Conta: {data.conta}</span>
            </div>
            <div className="flex flex-col border-b border-slate-50 pb-2">
              <span className="text-slate-400 text-xs font-bold uppercase">Dígito: {data.digito}</span>
            </div>
            <div className="flex flex-col border-b border-slate-50 pb-2">
              <span className="text-slate-400 text-xs font-bold uppercase">Agência: {data.agencia}</span>
            </div>
            <div className="flex flex-col border-b border-slate-50 pb-2">
              <span className="text-slate-400 text-xs font-bold uppercase">Tipo de Conta: {data.tipoConta}</span>
            </div>
          </div>
          
          <p className="text-slate-500 text-[12px] font-medium mt-6 leading-tight">
            Clique no botão abaixo para efetuar a transferência do empréstimo no valor de **R$ 7.500** para a Conta Bancária cadastrada.
          </p>
        </div>
      </div>
    );
  }

  if (message.type === MessageType.PIX_SUMMARY_CARD && message.data) {
    const pixKey = message.data;
    return (
      <div className="w-full flex justify-end mb-4 message-enter">
        <div className="w-[85%] bg-[#f8faff] rounded-3xl overflow-hidden shadow-sm border border-slate-100 p-6">
          <h3 className="text-[#1a1a1a] font-black text-lg mb-6 tracking-tight">Parabéns!</h3>
          <p className="text-[#64748b] text-sm font-medium mb-6">
            A sua solicitação de saque foi aprovada para a Chave Pix cadastrada:
          </p>
          
          <div className="w-full mb-8">
            <span className="text-[#1a1a1a] font-black text-lg block">Chave Pix: {pixKey}</span>
          </div>
          
          <p className="text-[#64748b] text-[15px] font-medium leading-relaxed">
            Clique no botão abaixo para efetuar a transferência e recebimento do empréstimo do valor de **R$ 7.500** para a conta da Chave Pix cadastrada.
          </p>
        </div>
      </div>
    );
  }

  if (message.type === MessageType.RECEIPT_CARD && message.data) {
    const data: BankData = message.data;
    return (
      <div className="w-full flex justify-end mb-4 message-enter">
        <div className="w-[85%] bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-50 p-6 flex flex-col items-center">
          <div className="w-20 mb-2">
             <img src={ASSETS.LOGO_CARD} alt="CredFácil" className="w-full h-auto" />
          </div>
          <h4 className="text-[#1a1a1a] font-bold text-sm mb-1">CredFácil S/A</h4>
          <p className="text-slate-400 text-[10px] mb-4">CNPJ 10.962.591/0002-12</p>
          
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full mb-6">
            <div className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
              <i className="fa-solid fa-check"></i>
            </div>
            <span className="text-xs font-bold">Pagamento Agendado</span>
          </div>

          <div className="w-full space-y-3 mb-6">
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-400 font-medium">Data de pagamento:</span>
              <span className="text-slate-700 font-bold">{receiptTimestamp.date}</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-400 font-medium">Horário:</span>
              <span className="text-slate-700 font-bold">{receiptTimestamp.time}</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-400 font-medium">Valor do pagamento:</span>
              <span className="text-slate-700 font-bold">R$ 7.500,00</span>
            </div>
            <div className="h-[1px] bg-slate-50 w-full" />
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-400 font-medium">Pagador:</span>
              <span className="text-slate-700 font-bold">CredFácil S/A</span>
            </div>
            <div className="flex flex-col text-[11px]">
              <span className="text-slate-400 font-medium mb-1">Beneficiário:</span>
              <span className="text-slate-700 font-bold">{data.beneficiario || "Wesley Denilson Delgado Monteiro"}</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-400 font-medium">CPF:</span>
              <span className="text-slate-700 font-bold">{data.cpf}</span>
            </div>
            <div className="h-[1px] bg-slate-50 w-full" />
            <div className="flex flex-col text-[11px]">
              <span className="text-slate-400 font-medium mb-1">Código de pagamento:</span>
              <span className="text-slate-700 font-bold break-all leading-tight">10497 31548 30060 117147 00255 499295 8 8454000008000</span>
            </div>
            <div className="flex flex-col text-[11px]">
              <span className="text-slate-400 font-medium mb-1">Autenticação:</span>
              <span className="text-slate-700 font-bold break-all uppercase">EA.32.75.C5.41.FB.6D.F5CC.69.3F</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (message.type === MessageType.INSURANCE_SUMMARY_CARD && message.data) {
    const data: BankData = message.data;
    return (
      <div className="w-full flex justify-end mb-4 message-enter">
        <div className="w-[85%] bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 p-6">
          <div className="space-y-4">
            <div>
              <span className="text-slate-400 text-xs font-bold uppercase block mb-1">CPF SOLICITANTE:</span>
              <span className="text-slate-700 font-bold text-sm block">{data.cpf}</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs font-bold uppercase block mb-1">NOME SOLICITANTE:</span>
              <span className="text-slate-700 font-bold text-sm block uppercase">{data.beneficiario || "Wesley Denilson Delgado Monteiro"}</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs font-bold uppercase block mb-1">VALOR DISPONÍVEL APROVADO PARA EMPRÉSTIMO: R$</span>
              <span className="text-slate-700 font-black text-lg block">R$ 7.500</span>
            </div>

            <div className="pt-4 border-t border-slate-100">
               <p className="text-slate-700 text-[13px] font-medium leading-relaxed">
                  <strong className="font-bold">ATENÇÃO:</strong> Para que seu saque de empréstimo seja efetuado para a Chave Pix cadastrada (<strong className="font-bold">{data.pix || "chave informada"}</strong>), é necessário efetuar o contrato do <strong className="font-bold text-emerald-600">Seguro Prestamista</strong>.
               </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (message.type === MessageType.VIDEO) {
    return (
      <div className="w-full flex justify-end mb-4 message-enter">
        <div className="w-[85%] bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-black">
          {/* FIX: Using the WistiaPlayer constant for the custom element tag */}
          <WistiaPlayer media-id="nn0ku19osd" seo="false" aspect="1.7877094972067038"></WistiaPlayer>
        </div>
      </div>
    );
  }

  if (message.type === MessageType.CONFIRM_BUTTONS) {
    if (isConfirming) return null;
    return (
      <div className="w-full flex flex-col items-end gap-3 mb-8 message-enter">
        <button 
          onClick={() => {
            setIsConfirming(true);
            onConfirmData?.(true);
          }}
          className="w-[85%] bg-[#00c853] text-white font-black py-4 px-4 rounded-xl shadow-md uppercase tracking-tight transition-transform active:scale-95 leading-tight text-center"
        >
          ESTÃO CORRETOS
        </button>
        <button 
          onClick={() => onConfirmData?.(false)}
          className="w-[85%] bg-rose-500 text-white font-black py-4 px-4 rounded-xl shadow-md uppercase tracking-tight transition-transform active:scale-95 leading-tight text-center"
        >
          NÃO ESTÃO CORRETOS
        </button>
      </div>
    );
  }

  if (message.type === MessageType.FINAL_OPTIONS) {
    if (hasSelected) return null;
    const btnClass = "w-[85%] bg-[#00c853] text-white font-black py-4 px-5 rounded-2xl shadow-md text-left transition-transform active:scale-95 leading-tight";
    return (
      <div className="w-full flex flex-col items-end gap-4 mb-8 message-enter">
        <button 
          onClick={() => {
            setHasSelected(true);
            onSimulationStart?.();
          }}
          className={btnClass}
        >
          1ª OPÇÃO - Empréstimo sem garantia <br/>
          <span className="text-[12px] opacity-90 font-bold">[R$ 2.200 ATÉ R$ 15.000]</span>
        </button>
        <button 
          onClick={() => {
            setHasSelected(true);
            onSimulationStart?.();
          }}
          className={btnClass}
        >
          2ª OPÇÃO - Empréstimo com Garantia de Veículo ou Imóvel <br/>
          <span className="text-[12px] opacity-90 font-bold">[R$ 20.000 ATÉ R$ 50.000]</span>
        </button>
      </div>
    );
  }

  if (message.type === MessageType.ANALYSIS_CARD) {
    return <AnalysisCard />;
  }

  if (message.type === MessageType.SUCCESS_BANNER) {
    return (
      <div className="w-full flex justify-end mb-4 message-enter">
        <div className="w-[85%] bg-white rounded-3xl overflow-hidden shadow-lg p-2 border border-slate-100">
           <img src="https://i.ibb.co/68vKqFk/congratulations.png" alt="Sucesso" className="w-full h-auto rounded-2xl" />
        </div>
      </div>
    );
  }

  if (message.type === MessageType.LOAN_SIMULATOR) {
    if (hasSelected) return null;
    const installmentsValue = Math.round(loanValue * 0.0131);
    return (
      <div className="w-full flex flex-col items-end mb-4 message-enter">
        <div className="w-[85%] bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 p-6">
          <h2 className="text-slate-400 font-bold text-[13px] text-center mb-4">Simule o valor do seu empréstimo</h2>
          
          <div className="text-center mb-6">
            <span className="text-[#00c853] text-4xl font-black">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(loanValue)}
            </span>
          </div>

          <div className="mb-8 px-2 relative">
            <input 
              type="range" 
              min="1000" 
              max="30000" 
              step="100"
              value={loanValue}
              onChange={(e) => setLoanValue(Number(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#00c853]"
            />
            <div className="flex justify-between text-[11px] font-bold text-slate-300 mt-2">
              <span>R$ 1.000</span>
              <span>R$ 30.000</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-8">
            <div className="bg-white rounded-2xl p-4 border border-slate-100 text-center shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Parcelas em até:</span>
              <span className="text-slate-700 font-black text-[15px] leading-tight block">120x de R$ {installmentsValue}</span>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-slate-100 text-center shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Taxa:</span>
              <span className="text-[#00c853] font-black text-[15px] block">0,81% a.m.</span>
            </div>
          </div>
        </div>
        
        <div className="w-full mt-4 flex justify-end">
            <button 
              onClick={() => {
                setHasSelected(true);
                onSimulationComplete?.();
              }}
              className="w-[85%] bg-[#00c853] text-white font-black py-4 rounded-xl shadow-md uppercase tracking-widest transition-transform active:scale-95 text-center text-lg"
            >
                SIMULAR AGORA!
            </button>
        </div>
      </div>
    );
  }

  if (message.type === MessageType.IFRAME) {
    return (
      <div className="w-full flex justify-end mb-8 message-enter">
        <div className="w-[95%] bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 h-[380px]">
          <iframe 
            src={ASSETS.EMBED_URL} 
            className="w-full h-full border-none"
            title="Simulador de Empréstimo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        </div>
      </div>
    );
  }

  if (message.type === MessageType.CONTINUE_BUTTON) {
    if (hasSelected) return null;
    return (
      <div className="w-full flex justify-end mb-8 message-enter">
        <button 
          onClick={() => {
            setHasSelected(true);
            onFinalContinue?.();
          }}
          className="w-[85%] bg-[#00c853] text-white font-black py-4 rounded-xl shadow-md uppercase tracking-widest transition-transform active:scale-95 text-center text-lg"
        >
          Continuar
        </button>
      </div>
    );
  }

  if (message.type === MessageType.ACTION_BUTTON) {
    if (hasSelected) return null;
    return (
      <div className="w-full flex justify-end mb-8 message-enter">
        <button 
          onClick={() => {
            setHasSelected(true);
            onActionClick?.(message.content || '');
          }}
          className="w-[85%] bg-[#00c853] text-white font-black py-4 rounded-xl shadow-md uppercase tracking-widest transition-transform active:scale-95 text-center text-lg"
        >
          {message.content}
        </button>
      </div>
    );
  }

  if (message.type === MessageType.SELECT_OPTIONS) {
    if (hasSelected) return null;
    const options: string[] = message.data || [];
    
    return (
      <div className="w-full flex flex-col items-end mb-8 message-enter px-2">
        <div className="grid grid-cols-1 gap-3 w-[90%]">
          {options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => {
                setHasSelected(true);
                onSelectOption?.(option);
              }}
              className="bg-[#00c853] text-white font-bold py-4 px-2 rounded-2xl shadow-md text-center transition-transform active:scale-95 text-sm leading-tight border border-emerald-400"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

// Componente Interno de Análise
const AnalysisCard: React.FC = () => {
  const steps = [
    "Realizando análise do seu perfil...",
    "Buscando histórico de crédito...",
    "Cruzando dados com a Receita Federal...",
    "Buscando a melhor proposta para você..."
  ];
  
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2500);

    const progressInterval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 1 : prev));
    }, 100);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="w-full flex justify-end mb-4 message-enter">
      <div className="w-[85%] bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 p-6 flex flex-col items-center text-center">
        <div className="text-4xl mb-4">⌛</div>
        <h3 className="text-emerald-600 font-black text-lg mb-2 uppercase tracking-tight">Aguarde um momento</h3>
        <p className="text-slate-500 text-sm font-medium mb-8 h-10 flex items-center justify-center">
          {steps[currentStep]}
        </p>

        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
          <div 
            className="bg-[#00c853] h-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
