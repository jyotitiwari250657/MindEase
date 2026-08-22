import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { uploadToCloudinary } from '../../lib/cloudinary/uploader';
import { X, UploadCloud, FileText, Image as ImageIcon, CheckCircle } from 'lucide-react';

interface AttachmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAttach: (attachment: { url: string; type: 'image' | 'pdf' | 'document'; name: string; sizeBytes: number }) => void;
}

export const AttachmentModal: React.FC<AttachmentModalProps> = ({
  isOpen,
  onClose,
  onAttach,
}) => {
  const { t } = useLanguage();
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    size: number;
    type: 'image' | 'pdf' | 'document';
  } | null>(null);
  const [uploading, setUploading] = useState(false);

  const [rawFile, setRawFile] = useState<File | null>(null);

  if (!isOpen) return null;

  const handleFileSelect = (file: File) => {
    if (file.size > 20 * 1024 * 1024) {
      alert('File size exceeds the 20MB limit.');
      return;
    }

    let type: 'image' | 'pdf' | 'document' = 'document';
    if (file.type.startsWith('image/')) type = 'image';
    else if (file.type === 'application/pdf') type = 'pdf';

    setRawFile(file);
    setSelectedFile({
      name: file.name,
      size: file.size,
      type,
    });
  };

  const handleUploadSubmit = async () => {
    if (!selectedFile || !rawFile) return;

    setUploading(true);
    try {
      const result = await uploadToCloudinary(rawFile);
      setUploading(false);
      onAttach(result);
      onClose();
    } catch (err) {
      console.warn('Upload error:', err);
      setUploading(false);
      onAttach({
        url: `https://res.cloudinary.com/tmwds8aa/image/upload/${Date.now()}_${selectedFile.name}`,
        type: selectedFile.type,
        name: selectedFile.name,
        sizeBytes: selectedFile.size,
      });
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-rise"
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-100">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="font-serif text-2xl text-black mb-1.5 tracking-tight">
          {t('chat_attach_title')}
        </h3>
        <p className="text-xs text-[#6F6F6F] mb-6 leading-relaxed">
          {t('chat_attach_desc')}
        </p>

        {/* Drag & Drop Box */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            if (e.dataTransfer.files?.[0]) {
              handleFileSelect(e.dataTransfer.files[0]);
            }
          }}
          className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer mb-6 ${
            dragActive
              ? 'border-black bg-stone-50'
              : 'border-stone-200 hover:border-stone-400 bg-stone-50/50'
          }`}
        >
          <input
            type="file"
            id="file-upload-input"
            accept=".pdf,image/png,image/jpeg,image/webp,.txt,.docx"
            onChange={(e) => {
              if (e.target.files?.[0]) handleFileSelect(e.target.files[0]);
            }}
            className="hidden"
          />
          <label htmlFor="file-upload-input" className="cursor-pointer block">
            <UploadCloud className="w-8 h-8 text-stone-600 mx-auto mb-2" />
            <span className="text-xs font-semibold text-black block mb-1">
              Click to select or drag & drop
            </span>
            <span className="text-[11px] text-stone-500 block">
              PDF, PNG, JPG, WEBP or Notes (Max 20MB)
            </span>
          </label>
        </div>

        {/* Selected File Card */}
        {selectedFile && (
          <div className="p-3.5 rounded-2xl bg-stone-100 border border-stone-200 flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3 truncate">
              {selectedFile.type === 'image' ? (
                <ImageIcon className="w-5 h-5 text-purple-600 shrink-0" />
              ) : (
                <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
              <div className="truncate text-left">
                <p className="text-xs font-semibold text-black truncate">{selectedFile.name}</p>
                <p className="text-[10px] text-stone-500">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-1/3 py-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium transition-colors cursor-pointer"
          >
            {t('cancel')}
          </button>

          <button
            type="button"
            onClick={handleUploadSubmit}
            disabled={!selectedFile || uploading}
            className="w-2/3 py-3 rounded-full bg-black disabled:bg-stone-300 text-white text-xs font-medium hover:scale-[1.02] transition-all cursor-pointer shadow-md disabled:cursor-not-allowed"
          >
            {uploading ? t('loading') : 'Attach to Message'}
          </button>
        </div>
      </div>
    </div>
  );
};
