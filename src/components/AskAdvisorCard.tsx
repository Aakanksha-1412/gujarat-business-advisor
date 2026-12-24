import React, { useState } from 'react';
import { Loader2, MessageCircle, Send } from 'lucide-react';
import { Language, UserInputFormState } from '../types';
import { AiService } from '../services/aiService';
import { getTranslation } from '../utils/translations';

interface AskAdvisorCardProps {
  input: UserInputFormState;
  currentLanguage: Language;
}

interface Exchange {
  question: string;
  answer: string;
  isError: boolean;
}

export const AskAdvisorCard: React.FC<AskAdvisorCardProps> = ({ input, currentLanguage }) => {
  const [question, setQuestion] = useState('');
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [loading, setLoading] = useState(false);
  const t = (key: string) => getTranslation(currentLanguage, key);

  const ask = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    const result = await AiService.ask({ ...input, language: currentLanguage }, trimmed);
    setExchanges((prev) => [
      ...prev,
      'answer' in result
        ? { question: trimmed, answer: result.answer, isError: false }
        : { question: trimmed, answer: t(result.error === 'noKey' ? 'askNoKey' : 'askFailed'), isError: true },
    ]);
    if ('answer' in result) setQuestion('');
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl border border-stone-200 border-t-4 border-t-[#2D5A27] p-6 sm:p-8 shadow-xs">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded bg-[#2D5A27] text-white flex items-center justify-center">
          <MessageCircle className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-base font-bold text-stone-900">{t('askTitle')}</h3>
          <p className="text-sm text-stone-600">{t('askDesc')}</p>
        </div>
      </div>

      <div className="space-y-3" aria-live="polite">
        {exchanges.map((item, idx) => (
          <div key={idx} className="text-base">
            <p className="font-bold text-stone-900 mb-1">{item.question}</p>
            <p
              className={`p-3 rounded border whitespace-pre-line leading-relaxed ${
                item.isError ? 'bg-[#F27D26]/5 border-[#F27D26]/30' : 'bg-[#FAF9F6] border-stone-200'
              }`}
            >
              {item.answer}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 my-4">
        {['askSample1', 'askSample2', 'askSample3'].map((key) => (
          <button
            key={key}
            type="button"
            disabled={loading}
            onClick={() => ask(t(key))}
            className="px-3 py-1.5 text-sm rounded border border-stone-300 bg-stone-50 hover:bg-stone-100 text-stone-700 cursor-pointer disabled:opacity-50"
          >
            {t(key)}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(question);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={question}
          maxLength={500}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t('askPlaceholder')}
          aria-label={t('askPlaceholder')}
          className="flex-1 min-w-0 bg-stone-50 border border-stone-300 rounded px-3.5 py-2.5 text-base text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D5A27]"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="px-4 py-2.5 rounded bg-[#F27D26] hover:brightness-110 text-white text-sm font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span>{t('askButton')}</span>
        </button>
      </form>
    </div>
  );
};
