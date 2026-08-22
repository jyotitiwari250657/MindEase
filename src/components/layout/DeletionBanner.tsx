import React from 'react';
import { Clock, XCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const DeletionBanner: React.FC = () => {
  const { user, cancelDeletion, hoursRemainingInDeletion } = useAuth();
  const { t } = useLanguage();

  if (!user?.deletion_requested) return null;

  return (
    <div
      role="alert"
      className="bg-amber-500 text-black px-4 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm font-medium shadow-sm animate-fade-rise"
    >
      <div className="flex items-center gap-2 max-w-5xl mx-auto flex-1">
        <Clock className="w-4 h-4 shrink-0 text-stone-900" />
        <span>
          {t('delete_banner_active', { hours: hoursRemainingInDeletion || 72 })}
        </span>
      </div>

      <button
        onClick={cancelDeletion}
        type="button"
        className="bg-black hover:bg-stone-800 text-white font-medium px-3 py-1 rounded-full text-xs transition-transform hover:scale-[1.02] flex items-center gap-1.5 cursor-pointer shrink-0"
      >
        <XCircle className="w-3.5 h-3.5" />
        <span>{t('delete_banner_cancel_btn')}</span>
      </button>
    </div>
  );
};
