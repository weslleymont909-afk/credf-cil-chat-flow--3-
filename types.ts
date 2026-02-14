
export enum MessageType {
  TEXT = 'TEXT',
  IMAGE_BUTTONS = 'IMAGE_BUTTONS',
  BANNER = 'BANNER',
  INPUT_CPF = 'INPUT_CPF',
  DATA_CARD = 'DATA_CARD',
  CONFIRM_BUTTONS = 'CONFIRM_BUTTONS',
  FINAL_OPTIONS = 'FINAL_OPTIONS',
  ANALYSIS_CARD = 'ANALYSIS_CARD',
  SUCCESS_BANNER = 'SUCCESS_BANNER',
  LOAN_SIMULATOR = 'LOAN_SIMULATOR',
  IFRAME = 'IFRAME',
  CONTINUE_BUTTON = 'CONTINUE_BUTTON',
  ACTION_BUTTON = 'ACTION_BUTTON',
  SELECT_OPTIONS = 'SELECT_OPTIONS',
  INPUT_PIX = 'INPUT_PIX',
  INPUT_TEXT = 'INPUT_TEXT',
  BANK_SUMMARY_CARD = 'BANK_SUMMARY_CARD',
  INSURANCE_SUMMARY_CARD = 'INSURANCE_SUMMARY_CARD',
  PIX_SUMMARY_CARD = 'PIX_SUMMARY_CARD',
  RECEIPT_CARD = 'RECEIPT_CARD',
  VIDEO = 'VIDEO'
}

export interface CpfData {
  nome: string;
  nascimento: string;
  mae: string;
}

export interface BankData {
  banco: string;
  tipoConta: string;
  conta: string;
  digito: string;
  agencia: string;
  cpf?: string;
  beneficiario?: string;
  pix?: string;
}

export interface Message {
  id: string;
  type: MessageType;
  content?: string;
  delay?: number;
  data?: any;
}

export interface ButtonOption {
  imageUrl: string;
  action: string;
}
