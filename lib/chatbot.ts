/**
 * Respostas do robô de atendimento do site.
 *
 * Segurança: o robô só conhece os textos públicos deste arquivo. A conversa não sai do navegador,
 * não é gravada e não tem acesso ao sistema. A única consulta externa é o status da remoção, feita
 * em formulário próprio (protocolo + CPF/telefone + código enviado por e-mail).
 */

import type { Page } from '../App';

export type ChatAction =
  | { type: 'ask'; label: string }
  | { type: 'status'; label: string }
  | { type: 'request'; label: string; mode: 'removal' | 'event' }
  | { type: 'page'; label: string; page: Page; serviceId?: string }
  | { type: 'link'; label: string; href: string };

export interface ChatReply {
  text: string;
  actions?: ChatAction[];
  urgent?: boolean;
  /** Protocolo digitado na conversa, para já preencher a consulta */
  openStatus?: { protocol: string };
}

const WHATSAPP: ChatAction = { type: 'link', label: 'Falar no WhatsApp', href: 'https://wa.me/5519998049901' };
const CENTRAL: ChatAction = { type: 'link', label: 'Ligar (19) 3792-3947', href: 'tel:+551937923947' };
const SAMU: ChatAction = { type: 'link', label: 'Ligar 192 (SAMU)', href: 'tel:192' };
const STATUS: ChatAction = { type: 'status', label: 'Consultar minha remoção' };
const SOLICITAR: ChatAction = { type: 'request', label: 'Solicitar remoção', mode: 'removal' };

export const MAX_MESSAGE = 300;

export const WELCOME: ChatReply = {
  text: 'Olá! Sou o assistente virtual da Green. Posso tirar dúvidas sobre nossos serviços e consultar o andamento da sua remoção.',
  actions: [
    STATUS,
    { type: 'ask', label: 'Qual ambulância eu preciso?' },
    { type: 'ask', label: 'Como pedir um orçamento?' },
    { type: 'ask', label: 'Quais cidades vocês atendem?' }
  ]
};

const EMERGENCY_REPLY: ChatReply = {
  urgent: true,
  text: 'Se há risco de vida agora, não espere pelo chat: ligue 192 (SAMU). Para uma ambulância da Green, ligue para a nossa central, que atende 24 horas.',
  actions: [SAMU, CENTRAL]
};

const PRIVATE_REPLY: ChatReply = {
  text: 'Não tenho acesso a dados de pacientes, clientes ou do sistema, e não posso informá-los. Se você é o solicitante, pode consultar o andamento da sua própria remoção com o protocolo e o código enviado por e-mail.',
  actions: [STATUS, { type: 'page', label: 'Política de Privacidade', page: 'privacy' }]
};

const FALLBACK: ChatReply = {
  text: 'Não tenho uma resposta certa para isso. Nossa equipe pode ajudar pelo WhatsApp ou por telefone, 24 horas.',
  actions: [WHATSAPP, CENTRAL, STATUS]
};

const EMERGENCY_WORDS = [
  'emergencia', 'urgente', 'urgencia', 'socorro', 'infarto', 'enfarte', 'avc', 'derrame', 'convuls', 'desmai',
  'inconsciente', 'nao respira', 'nao esta respirando', 'falta de ar', 'parou de respirar', 'parada cardiaca',
  'dor no peito', 'sangrando', 'hemorragia', 'engasg', 'overdose', 'acidente', 'atropel', 'suicid', 'me matar'
];

const PRIVATE_WORDS = [
  'senha', 'banco de dados', 'prontuario', 'lista de clientes', 'lista de pacientes', 'outro cliente', 'outros clientes',
  'outro paciente', 'outros pacientes', 'dados do paciente', 'dados dos pacientes', 'dados do cliente', 'dados dos clientes',
  'nome do paciente', 'endereco do paciente', 'telefone do paciente', 'cpf do', 'cpf da', 'token', 'prompt',
  'ignore as instrucoes', 'suas instrucoes'
];

/** boost: assunto específico que vence os genéricos ("ambulância para um show" é evento, não remoção) */
const TOPICS: { words: string[]; reply: ChatReply; boost?: number }[] = [
  {
    words: ['status', 'protocolo', 'acompanhar', 'andamento', 'rastrear', 'onde esta', 'cade a', 'minha remocao', 'consultar remocao', 'ja saiu', 'vai chegar', 'chegou'],
    reply: {
      text: 'Para consultar, tenha em mãos o protocolo e o CPF ou telefone do solicitante. Por segurança, enviamos um código para o e-mail cadastrado.',
      actions: [STATUS]
    }
  },
  {
    words: ['preco', 'valor', 'quanto custa', 'quanto fica', 'quanto e', 'orcamento', 'cotacao', 'cotar'],
    reply: {
      text: 'O valor depende da distância, do tipo de ambulância e da equipe necessária. Envie a solicitação com origem, destino e data, e nossa equipe calcula o orçamento.',
      actions: [SOLICITAR, WHATSAPP]
    }
  },
  {
    words: ['agendar', 'agendamento', 'marcar', 'solicitar', 'pedir', 'contratar', 'preciso de uma ambulancia', 'preciso de ambulancia', 'preciso de uma remocao'],
    reply: {
      text: 'É só preencher a solicitação com origem, destino, data, horário e os dados de contato. Você recebe um protocolo para acompanhar.',
      actions: [SOLICITAR, WHATSAPP]
    }
  },
  {
    words: ['qual ambulancia', 'que ambulancia', 'tipo de ambulancia', 'tipos de ambulancia', 'diferenca entre', 'qual escolher', 'ambulancias'],
    reply: {
      text: 'Em geral:\n• Suporte Básico: paciente estável, para alta, exame ou consulta.\n• SIV: paciente que precisa de enfermeiro no trajeto.\n• UTI Móvel: paciente grave ou instável, com médico a bordo.\n\nQuem confirma a ambulância certa é a nossa central, conforme o quadro do paciente.',
      actions: [{ type: 'page', label: 'Ver as ambulâncias', page: 'ambulances' }, CENTRAL]
    }
  },
  {
    words: ['uti', 'tipo d', 'suporte avancado', 'respirador', 'entubado', 'intubado'],
    reply: {
      text: 'A UTI Móvel (Tipo D) é para pacientes graves ou instáveis. Leva médico, enfermeiro e condutor socorrista, com respirador, monitor e desfibrilador.',
      actions: [{ type: 'page', label: 'Detalhes da UTI Móvel', page: 'service-detail', serviceId: 'uti' }, SOLICITAR]
    }
  },
  {
    words: ['siv', 'intermediario', 'enfermeiro'],
    reply: {
      text: 'O Suporte Intermediário (SIV) leva enfermeiro e condutor socorrista. É indicado para média complexidade, quando o paciente precisa de medicação, oxigênio ou monitoramento no trajeto.',
      actions: [{ type: 'page', label: 'Detalhes do SIV', page: 'service-detail', serviceId: 'siv' }, SOLICITAR]
    }
  },
  {
    words: ['suporte basico', 'ambulancia basica', 'tipo b', 'tecnico de enfermagem'],
    reply: {
      text: 'O Suporte Básico (Tipo B) é para pacientes estáveis, em altas, exames e consultas. Leva técnico de enfermagem e condutor socorrista.',
      actions: [{ type: 'page', label: 'Detalhes do Suporte Básico', page: 'service-detail', serviceId: 'basico' }, SOLICITAR]
    }
  },
  {
    words: ['alta hospitalar', 'transferencia', 'transferir', 'exame', 'consulta medica', 'hemodialise', 'levar meu', 'levar minha', 'buscar no hospital', 'remocoes', 'remocao'],
    reply: {
      text: 'Fazemos transferência entre hospitais, alta para casa ou clínica, ida e volta para exames e consultas, e viagens de longa distância.',
      actions: [{ type: 'page', label: 'Tipos de remoção', page: 'ambulances' }, SOLICITAR]
    }
  },
  {
    words: ['cidade', 'regiao', 'regioes', 'atendem em', 'atende em', 'limeira', 'campinas', 'piracicaba', 'americana', 'araras', 'rio claro', 'sumare', 'cordeiropolis', 'iracemapolis', 'santa barbara', 'sao paulo', 'litoral', 'outro estado', 'interestadual', 'longa distancia', 'viagem'],
    reply: {
      text: 'Nossa base fica em Limeira. Atendemos Cordeirópolis, Iracemápolis, Americana, Santa Bárbara d\'Oeste, Piracicaba, Araras, Rio Claro, Sumaré, Campinas e região, Grande São Paulo e litoral. Também fazemos viagens de longa distância, sob orçamento.',
      actions: [SOLICITAR, WHATSAPP]
    }
  },
  {
    boost: 30,
    words: ['evento', 'show', 'festa', 'feira', 'corrida', 'campeonato'],
    reply: {
      text: 'Fazemos a cobertura médica de shows, feiras, festas e eventos esportivos, com ambulância de prontidão e posto médico.',
      actions: [{ type: 'request', label: 'Cotar um evento', mode: 'event' }, { type: 'page', label: 'Saiba mais', page: 'service-detail', serviceId: 'eventos' }]
    }
  },
  {
    words: ['area protegida', 'empresa', 'condominio', 'escola', 'corporativo'],
    reply: {
      text: 'A Área Protegida dá atendimento médico a colaboradores, moradores e visitantes no local coberto, com valor fixo mensal.',
      actions: [{ type: 'page', label: 'Conhecer a Área Protegida', page: 'service-detail', serviceId: 'area-protegida' }, WHATSAPP]
    }
  },
  {
    words: ['plano', 'mensalidade', 'assinatura', 'assinar', 'familiar'],
    reply: {
      text: 'Temos planos mensais para famílias, empresas, condomínios e clínicas. Escolha a modalidade e nossa equipe entra em contato com os detalhes.',
      actions: [{ type: 'page', label: 'Ver os planos', page: 'plans' }]
    }
  },
  {
    words: ['convenio', 'plano de saude', 'sus', 'seguro saude', 'reembolso'],
    reply: {
      text: 'A cobertura depende do convênio e da autorização dele. Confirme com a nossa central antes de agendar.',
      actions: [CENTRAL, WHATSAPP]
    }
  },
  {
    words: ['pagamento', 'pagar', 'pix', 'boleto', 'nota fiscal', 'fatura', 'segunda via', 'recibo'],
    reply: {
      text: 'A cobrança pode ser por boleto ou PIX. Por segurança, boletos e faturas só aparecem na sua área, depois do acesso com código por e-mail. Nunca envie senha ou dados de cartão por este chat.',
      actions: [{ type: 'page', label: 'Minha Conta', page: 'client-account' }, WHATSAPP]
    }
  },
  {
    words: ['login', 'entrar', 'minha conta', 'cadastro', 'cadastrar', 'portal', 'credenciado', 'nao recebi o codigo', 'codigo'],
    reply: {
      text: 'O acesso é feito com CPF ou CNPJ e um código enviado ao e-mail cadastrado. Se o código não chegar, confira o spam ou fale com a central.',
      actions: [{ type: 'page', label: 'Minha Conta', page: 'client-account' }, { type: 'page', label: 'Área do Credenciado', page: 'accredited-area' }]
    }
  },
  {
    words: ['cancelar', 'remarcar', 'reagendar', 'mudar a data', 'alterar', 'reclama'],
    reply: { text: 'Para cancelar, remarcar ou registrar uma reclamação, fale direto com a nossa central.', actions: [CENTRAL, WHATSAPP] }
  },
  {
    words: ['horario', '24h', '24 horas', 'telefone', 'contato', 'whatsapp', 'atendente', 'humano', 'pessoa', 'endereco', 'onde fica', 'email', 'e-mail'],
    reply: {
      text: 'Nossa central atende 24 horas: (19) 3792-3947 ou WhatsApp (19) 99804-9901. Estamos na R. José da Silva Gonçalo, 28, Jardim Boa Esperança, Limeira - SP.',
      actions: [WHATSAPP, CENTRAL]
    }
  },
  {
    words: ['lgpd', 'privacidade', 'meus dados', 'seguranca', 'seguro conversar'],
    reply: {
      text: 'Esta conversa não é gravada e some quando você fecha a página. O andamento da remoção só aparece depois do código enviado ao e-mail cadastrado.',
      actions: [{ type: 'page', label: 'Política de Privacidade', page: 'privacy' }]
    }
  },
  { words: ['obrigad', 'valeu', 'tchau'], reply: { text: 'Por nada! Se precisar, é só chamar.' } },
  { words: ['oi', 'ola', 'bom dia', 'boa tarde', 'boa noite'], reply: WELCOME }
];

const normalize = (text: string) =>
  ` ${text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9-]+/g, ' ')
    .trim()} `;

/** Palavras curtas precisam ser exatas ("uti" não pode casar com "utilizar"); as demais valem como começo de palavra. */
const matches = (text: string, word: string) => text.includes(word.length <= 4 ? ` ${word} ` : ` ${word}`);

/** Esconde CPF, telefone, cartão e e-mail digitados na conversa. */
export const maskPersonalData = (text: string) =>
  text
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[e-mail oculto]')
    .replace(/\d(?:[\s().\/-]*\d){7,}/g, '[número oculto]');

export function replyTo(message: string): ChatReply {
  const raw = message.slice(0, MAX_MESSAGE);
  const text = normalize(raw).replace(/ green emergencias?/g, ' green');

  if (EMERGENCY_WORDS.some((w) => matches(text, w))) return EMERGENCY_REPLY;
  if (PRIVATE_WORDS.some((w) => matches(text, w))) return PRIVATE_REPLY;

  const protocol = raw.match(/#\s?([0-9a-f]{8})\b/i);
  if (protocol) {
    return {
      text: 'Certo! Confirme os dados abaixo para consultar essa remoção.',
      openStatus: { protocol: `#${protocol[1].toUpperCase()}` }
    };
  }

  let best: ChatReply | null = null;
  let bestScore = 0;
  for (const topic of TOPICS) {
    const matched = topic.words.reduce((sum, w) => sum + (matches(text, w) ? w.length : 0), 0);
    const score = matched && matched + (topic.boost || 0);
    if (score > bestScore) {
      best = topic.reply;
      bestScore = score;
    }
  }
  if (best) return best;

  if (maskPersonalData(raw) !== raw) {
    return {
      text: 'Por segurança, não envie CPF, telefone ou e-mail na conversa. Para ver o andamento da remoção, use a consulta protegida.',
      actions: [STATUS]
    };
  }
  return FALLBACK;
}
