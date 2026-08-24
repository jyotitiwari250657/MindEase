import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { MockBackendEngine } from '../../lib/storage/mockBackend';
import { DeleteAccountModal } from './DeleteAccountModal';
import { Download, Globe, Shield, Trash2, LogOut, Check, User as UserIcon } from 'lucide-react';

interface SettingsViewProps {
  onOpenLanguageModal: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onOpenLanguageModal }) => {
  const { t, language } = useLanguage();
  const { user, updateProfileName, signOut } = useAuth();

  const [name, setName] = useState(user?.display_name || '');
  const [savedToast, setSavedToast] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileName(name.trim());
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleDownloadData = () => {
    const jsonString = MockBackendEngine.exportUserData();
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindease_my_data_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-rise">
      {/* Header */}
      <div className="border-b border-stone-200 pb-6">
        <span className="text-xs uppercase tracking-wider text-[#6F6F6F] font-semibold">
          Preferences & Privacy
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-black mt-0.5 tracking-tight">
          {t('settings_title')}
        </h1>
      </div>

      {/* 1. Minimal Profile Card */}
      <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-stone-900 text-white flex items-center justify-center text-lg font-bold font-serif shadow-md">
            {user?.avatar_initials || 'A'}
          </div>
          <div>
            <h2 className="font-serif text-xl text-black tracking-tight">
              {user?.display_name || 'MindEase Member'}
            </h2>
            <p className="text-xs text-stone-500">{user?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSaveName} className="space-y-4">
          <div>
            <label
              htmlFor="settings-name-input"
              className="block text-xs font-semibold text-stone-800 mb-1.5"
            >
              {t('settings_name_label')}
            </label>
            <div className="flex items-center gap-3">
              <input
                id="settings-name-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav"
                className="flex-1 px-4 py-2.5 rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-black/20 text-xs sm:text-sm"
              />
              <button
                type="submit"
                className="rounded-full px-5 py-2.5 bg-black text-white hover:scale-[1.02] text-xs font-semibold transition-transform cursor-pointer shadow-sm"
              >
                {savedToast ? (
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Check className="w-3.5 h-3.5" /> Saved
                  </span>
                ) : (
                  t('save')
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* 2. Language Preference */}
      <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-black flex items-center justify-center p-1.5 shadow-xs">
            <img src="/logo.png" alt="MindEase Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h3 className="font-serif text-lg text-black">{t('settings_lang_label')}</h3>
            <p className="text-xs text-[#6F6F6F]">
              Current:{' '}
              {language === 'hi'
                ? 'हिन्दी (Hindi)'
                : language === 'ta'
                ? 'தமிழ் (Tamil)'
                : language === 'bn'
                ? 'বাংলা (Bengali)'
                : language === 'te'
                ? 'తెలుగు (Telugu)'
                : language === 'mr'
                ? 'मराठी (Marathi)'
                : language === 'gu'
                ? 'ગુજરાતી (Gujarati)'
                : language === 'kn'
                ? 'ಕನ್ನಡ (Kannada)'
                : 'English (Global)'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenLanguageModal}
          className="rounded-full px-5 py-2 border border-stone-200 hover:border-black text-xs font-medium text-black transition-colors cursor-pointer bg-stone-50 hover:bg-white"
        >
          Change Language
        </button>
      </div>

      {/* 3. Data Sovereignty & "Download My Data" */}
      <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-lg text-black">{t('settings_data_title')}</h3>
            <p className="text-xs text-[#6F6F6F] leading-relaxed">
              {t('settings_download_desc')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownloadData}
          className="rounded-full px-6 py-3 bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2 border border-stone-200 shadow-sm"
        >
          <Download className="w-4 h-4" />
          <span>{t('settings_download_btn')}</span>
        </button>
      </div>

      {/* 4. Account Deletion & Sign Out */}
      <div className="rounded-3xl bg-rose-50/50 border border-rose-200/70 p-6 sm:p-8 shadow-sm space-y-4 text-rose-950">
        <div>
          <h3 className="font-serif text-lg text-rose-950 mb-1">{t('settings_delete_title')}</h3>
          <p className="text-xs text-rose-800 leading-relaxed">
            {t('settings_delete_desc')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setIsDeleteModalOpen(true)}
            className="rounded-full px-5 py-2.5 bg-rose-700 hover:bg-rose-800 text-white text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t('settings_delete_btn')}</span>
          </button>

          <button
            type="button"
            onClick={signOut}
            className="rounded-full px-5 py-2.5 bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t('settings_sign_out')}</span>
          </button>
        </div>
      </div>

      {/* Account Deletion Modal */}
      <DeleteAccountModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
      />
    </div>
  );
};
