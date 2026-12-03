import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Lock, Send, X } from 'lucide-react';
import { Page } from '../App';
import { RequestFormMode } from './UnifiedRequestForm';
import { ChatAction, ChatReply, MAX_MESSAGE, maskPersonalData, replyTo, WELCOME } from '../lib/chatbot';
import { fetchRemovalTracking, formatProtocol, TrackingCodeRequiredError } from '../lib/remocoesPro';

interface ChatBotProps {
  onNavigate: (page: Page, serviceId?: string) => void;
  onOpenRequestModal: (mode: RequestFormMode) => void;
}

interface Message extends ChatReply {
  id: number;
  from: 'bot' | 'user';
}

/** Sem uso por este tempo, a conversa é apagada (computador compartilhado). */
const IDLE_MS = 10 * 60 * 1000;

const welcomeMessages = (): Message[] => [{ ...WELCOME, id: 0, from: 'bot' }];

const dateBR = (date: string) => date.slice(0, 10).split('-').reverse().join('/');

const inputClass =
  'w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 outline-none text-base sm:text-sm text-[#0a2619] disabled:opacity-60';

/** Consulta protegida: os dados digitados ficam só neste formulário e nunca entram na conversa. */
const StatusForm: React.FC<{
  initialProtocol: string;
  onCancel: () => void;
  onResult: (text: string) => void;
}> = ({ initialProtocol, onCancel, onResult }) => {
  const [protocol, setProtocol] = useState(initialProtocol);
  const [verifier, setVerifier] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const search = async (codigo?: string) => {
    setLoading(true);
    setError(null);
    try {
      const r = await fetchRemovalTracking(protocol, verifier, { codigo, resumo: true });
      const steps = r.history.slice(1).filter((h) => h.completed);
      onResult(
        [
          `Remoção ${formatProtocol(r.protocol)}`,
          `Situação: ${r.status}`,
          r.date ? `Data prevista: ${dateBR(r.date)}${r.timeOrigin ? ` às ${r.timeOrigin.slice(0, 5)}` : ''}` : '',
          ...steps.map((s) => `✓ ${s.label}: ${s.date}`)
        ]
          .filter(Boolean)
          .join('\n')
      );
    } catch (err: any) {
      if (err instanceof TrackingCodeRequiredError) {
        setCodeSent(err.message);
        setCode('');
      } else {
        setError(err?.message || 'Não foi possível consultar agora. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        search(codeSent ? code : undefined);
      }}
      className="p-4 border-t border-slate-200 bg-white space-y-3 shrink-0"
    >
      <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
        <Lock size={13} /> Consulta protegida
      </p>

      {!codeSent ? (
        <>
          <input
            autoFocus
            required
            maxLength={40}
            value={protocol}
            onChange={(e) => setProtocol(e.target.value)}
            placeholder="Protocolo. Ex.: #1A2B3C4D"
            aria-label="Protocolo"
            autoComplete="off"
            className={inputClass}
          />
          <input
            required
            maxLength={20}
            inputMode="tel"
            value={verifier}
            onChange={(e) => setVerifier(e.target.value)}
            placeholder="CPF ou telefone do solicitante"
            aria-label="CPF ou telefone do solicitante"
            autoComplete="off"
            className={inputClass}
          />
        </>
      ) : (
        <>
          <p className="text-xs text-slate-600">{codeSent}</p>
          <input
            autoFocus
            required
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="Código de 6 dígitos"
            aria-label="Código de 6 dígitos"
            className={`${inputClass} text-center font-bold tracking-widest`}
          />
        </>
      )}

      {error && <p role="alert" className="text-xs font-semibold text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100">
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading || (!!codeSent && code.length !== 6)}
          className="flex-1 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading && <Loader2 size={15} className="animate-spin" />}
          {codeSent ? 'Confirmar código' : 'Consultar'}
        </button>
      </div>
      {codeSent && (
        <button type="button" disabled={loading} onClick={() => search()} className="text-xs font-bold text-emerald-700 hover:underline disabled:opacity-50">
          Reenviar código
        </button>
      )}
    </form>
  );
};

const ChatBot: React.FC<ChatBotProps> = ({ onNavigate, onOpenRequestModal }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(welcomeMessages);
  const [input, setInput] = useState('');
  const [statusProtocol, setStatusProtocol] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  const add = (from: Message['from'], reply: ChatReply) => {
    const id = nextId.current++;
    setMessages((prev) => [...prev.slice(-40), { ...reply, id, from }]);
  };

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open, statusProtocol]);

  useEffect(() => {
    if (messages.length <= 1 && statusProtocol === null) return;
    const timer = window.setTimeout(() => {
      setMessages(welcomeMessages());
      setStatusProtocol(null);
      setInput('');
    }, IDLE_MS);
    return () => window.clearTimeout(timer);
  }, [messages, statusProtocol, input]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const send = (text: string) => {
    const clean = text.trim().slice(0, MAX_MESSAGE);
    if (!clean) return;
    const reply = replyTo(clean);
    add('user', { text: maskPersonalData(clean) });
    add('bot', reply);
    setInput('');
    if (reply.openStatus) setStatusProtocol(reply.openStatus.protocol);
  };

  const run = (action: Exclude<ChatAction, { type: 'link' }>) => {
    if (action.type === 'ask') return send(action.label);
    if (action.type === 'status') return setStatusProtocol('');
    setOpen(false);
    if (action.type === 'request') onOpenRequestModal(action.mode);
    else onNavigate(action.page, action.serviceId);
  };

  const chipClass =
    'px-3 py-2 rounded-xl border border-emerald-200 bg-white hover:bg-emerald-50 text-emerald-800 text-xs font-bold text-left transition-colors';

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir o assistente virtual"
        className="fixed bottom-6 right-6 z-[60] w-[72px] h-[72px] rounded-full border-[3px] border-white bg-emerald-200 ring-2 ring-emerald-600 hover:ring-4 shadow-2xl transition-shadow"
      >
        <img src="/atendente.svg" alt="" className="w-full h-full rounded-full" />
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label="Assistente virtual da Green"
      className="fixed z-[70] inset-x-3 bottom-3 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[380px] h-[560px] max-h-[calc(100dvh-1.5rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-fadeIn"
    >
      <header className="bg-[#0a2619] text-white px-4 py-3 flex items-center gap-3 shrink-0">
        <img src="/atendente.svg" alt="" className="w-10 h-10 rounded-full shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm">Assistente Green</p>
          <p className="text-xs text-emerald-100/80">Atendimento automático</p>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Fechar o assistente" className="p-2 rounded-lg hover:bg-white/10">
          <X size={18} />
        </button>
      </header>

      <div ref={listRef} aria-live="polite" className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 bg-slate-50">
        {messages.map((m) => (
          <div key={m.id} className={m.from === 'user' ? 'flex justify-end' : ''}>
            <div
              className={`max-w-[88%] w-fit px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line break-words ${
                m.from === 'user'
                  ? 'bg-emerald-700 text-white'
                  : m.urgent
                    ? 'bg-red-50 text-red-900 border border-red-200 font-semibold'
                    : 'bg-white text-[#0a2619] border border-slate-200'
              }`}
            >
              {m.text}
            </div>
            {m.actions && (
              <div className="flex flex-wrap gap-2 mt-2">
                {m.actions.map((a) =>
                  a.type === 'link' ? (
                    <a
                      key={a.label}
                      href={a.href}
                      {...(a.href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={chipClass}
                    >
                      {a.label}
                    </a>
                  ) : (
                    <button key={a.label} type="button" onClick={() => run(a)} className={chipClass}>
                      {a.label}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {statusProtocol !== null ? (
        <StatusForm
          key={statusProtocol}
          initialProtocol={statusProtocol}
          onCancel={() => setStatusProtocol(null)}
          onResult={(text) => {
            setStatusProtocol(null);
            add('bot', { text });
          }}
        />
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="p-3 border-t border-slate-200 bg-white flex gap-2 shrink-0"
        >
          <input
            value={input}
            maxLength={MAX_MESSAGE}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escreva sua dúvida"
            aria-label="Escreva sua dúvida"
            autoComplete="off"
            className={inputClass}
          />
          <button type="submit" disabled={!input.trim()} aria-label="Enviar" className="px-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white disabled:opacity-40">
            <Send size={17} />
          </button>
        </form>
      )}
    </section>
  );
};

export default ChatBot;
