'use client';

import { useState } from 'react';
import { Bot, Send, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';

export function AuraDrawer() {
  const { auraOpen, auraContextLabel, auraMessages, closeAura, sendAuraMessage } = useGameStore();
  const [draft, setDraft] = useState('');

  if (!auraOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendAuraMessage(draft);
    setDraft('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col border-l border-cyan-400/25 bg-[#0e1326] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/40">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-base font-bold text-white">Trợ lý Học tập AI</h2>
                <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                  Phương pháp Gợi mở
                </span>
              </div>
              <p className="text-xs text-slate-400">{auraContextLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAura}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
            aria-label="Đóng AURA"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-2 border-b border-white/5 bg-cyan-950/30 px-5 py-2 text-xs text-cyan-200/90">
          <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-400" />
          <span>Chế độ Bảo mật Đáp án: Hướng dẫn từng bước, không cung cấp trực tiếp đáp án khi đang làm bài đánh giá.</span>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {auraMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-violet-600/90 text-white'
                    : 'border border-white/10 bg-[#171d38] text-slate-200'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 p-4">
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {['Gợi ý phương pháp giải bài này', 'Cho tôi đáp án luôn đi'].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => sendAuraMessage(quick)}
                className="inline-flex items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 text-xs text-cyan-200 hover:bg-cyan-400/20"
              >
                <Sparkles className="h-3 w-3" />
                {quick}
              </button>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Đặt câu hỏi về lý thuyết, công thức hoặc bước giải..."
              className="flex-1 rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-3.5 text-slate-950 font-semibold hover:bg-cyan-300"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
