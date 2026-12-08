import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import {
  askPortfolioAssistant,
  SUGGESTED_QUESTIONS,
} from '../../services/assistantService';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
}

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! I am Vedant's Portfolio Assistant. I answer questions strictly from verified portfolio records (Local Knowledge Base, ready for API backend). Ask a question or tap a prompt below.",
    },
  ]);
  const nextIdRef = useRef(2);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  async function handleAsk(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || busy) return;

    const userMsg: ChatMessage = {
      id: nextIdRef.current++,
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setBusy(true);

    try {
      const reply = await askPortfolioAssistant(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          sender: 'bot',
          text: reply.answer,
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    void handleAsk(input);
  }

  return (
    <>
      <button
        type="button"
        className="assistant-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="portfolio-ai-assistant"
      >
        {open ? <X size={18} /> : <Bot size={18} />}
        <span>{open ? 'Close Assistant' : 'Ask Portfolio AI'}</span>
      </button>

      {open && (
        <aside
          id="portfolio-ai-assistant"
          className="assistant-drawer"
          aria-label="Portfolio Q&A Assistant"
        >
          <div className="assistant-head">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Sparkles size={16} style={{ color: 'var(--accent-cyan)' }} />
                <strong style={{ fontSize: '0.96rem' }}>Portfolio Q&amp;A Assistant</strong>
              </div>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                Verified Local Q&amp;A · API-Ready Architecture
              </span>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setOpen(false)}
              aria-label="Minimize assistant"
            >
              <X size={16} />
            </button>
          </div>

          <div className="assistant-messages" ref={listRef} aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`assistant-bubble ${msg.sender === 'bot' ? 'is-bot' : 'is-user'}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="assistant-suggestions" aria-label="Suggested questions">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                className="assistant-chip"
                onClick={() => void handleAsk(q)}
                disabled={busy}
              >
                {q}
              </button>
            ))}
          </div>

          <form className="assistant-input-form" onSubmit={handleSubmit}>
            <label htmlFor="assistant-query-input" className="sr-only">
              Ask a question about Vedant Aher
            </label>
            <input
              id="assistant-query-input"
              type="text"
              className="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Vedant, B.Tech CSE, Shortfundly, or projects..."
              disabled={busy}
            />
            <button
              type="submit"
              className="btn btn-primary btn-sm"
              disabled={busy || input.trim().length === 0}
              aria-label="Send question"
            >
              <Send size={15} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
