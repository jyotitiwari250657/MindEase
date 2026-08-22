import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { AlertTriangle, Clock, X } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const { requestDeletion } = useAuth();
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reason.trim().length < 10) return;

    setIsSubmitting(true);
    setTimeout(() => {
      requestDeletion(reason.trim());
      setIsSubmitting(false);
      onClose();
    }, 500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-rise"
    >
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-100">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4 border border-amber-200">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl text-black mb-2 tracking-tight">
          {t('delete_modal_title')}
        </h3>

        <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-950 leading-relaxed mb-6 flex items-start gap-2.5">
          <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p>{t('delete_modal_warning')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="deletion-reason-input"
              className="block text-xs font-semibold text-stone-800 mb-1.5"
            >
              {t('delete_modal_reason_label')}
            </label>
            <textarea
              id="deletion-reason-input"
              rows={4}
              required
              minLength={10}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={t('delete_modal_reason_placeholder')}
              className="w-full p-4 rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-black/20 text-xs sm:text-sm"
            />
            <span className="text-[10px] text-stone-400 block mt-1">
              Minimum 10 characters ({reason.trim().length}/10)
            </span>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-1/3 py-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium transition-colors cursor-pointer"
            >
              {t('cancel')}
            </button>

            <button
              type="submit"
              disabled={reason.trim().length < 10 || isSubmitting}
              className="w-2/3 py-3 rounded-full bg-rose-700 disabled:bg-stone-300 text-white text-xs font-semibold hover:bg-rose-800 transition-all cursor-pointer shadow-md disabled:cursor-not-allowed"
            >
              {isSubmitting ? t('loading') : t('delete_modal_confirm_btn')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
