import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { MockBackendEngine } from '../../lib/storage/mockBackend';
import { generateCompanionReply } from '../../lib/ai/geminiClient';
import { AttachmentModal } from './AttachmentModal';
import { AIBotAvatar } from './AIBotAvatar';
import type { Conversation, ChatMessage } from '../../types';
import {
  Send,
  Paperclip,
  Plus,
  Trash2,
  Sparkles,
  FileText,
  Image as ImageIcon,
  ShieldAlert,
  HelpCircle,
} from 'lucide-react';

interface ChatViewProps {
  onOpenHelplines: () => void;
  onOpenTools: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ onOpenHelplines, onOpenTools }) => {
  const { t, language } = useLanguage();
  const { user } = useAuth();

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvId, setActiveConvId] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isAttachModalOpen, setIsAttachModalOpen] = useState(false);
  const [attachedFile, setAttachedFile] = useState<{
    url: string;
    name: string;
    type: 'image' | 'pdf' | 'document';
    sizeBytes: number;
  } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. Initial Load: Fetch or create active conversation
  useEffect(() => {
    const convs = MockBackendEngine.getConversations();
    setConversations(convs);
    if (convs.length > 0) {
      setActiveConvId(convs[0].id);
      setMessages(MockBackendEngine.getMessages(convs[0].id));
    } else {
      const newConv = MockBackendEngine.createConversation('General Well-Being Check');
      setConversations([newConv]);
      setActiveConvId(newConv.id);
      setMessages([]);
    }
  }, []);

  // 2. Sync messages on conversation switch
  useEffect(() => {
    if (activeConvId) {
      setMessages(MockBackendEngine.getMessages(activeConvId));
    }
  }, [activeConvId]);

  // 3. Auto-scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleNewConversation = () => {
    const title = language === 'hi' ? 'नई बातचीत' : 'New Reflection';
    const newConv = MockBackendEngine.createConversation(title);
    setConversations(MockBackendEngine.getConversations());
    setActiveConvId(newConv.id);
    setMessages([]);
  };

  const handleDeleteConversation = (id: string) => {
    MockBackendEngine.deleteConversation(id);
    const updated = MockBackendEngine.getConversations();
    setConversations(updated);
    if (activeConvId === id) {
      if (updated.length > 0) {
        setActiveConvId(updated[0].id);
        setMessages(MockBackendEngine.getMessages(updated[0].id));
      } else {
        handleNewConversation();
      }
    }
  };

  // Empathetic simulated AI response generator (matches Gemini 2.5 Flash safety persona)
  const generateGeminiResponse = (userPrompt: string, hasDoc: boolean): string => {
    const lower = userPrompt.toLowerCase();

    // Crisis keywords detection (TRD Section 3.2 Safety Guardrail)
    if (
      lower.includes('suicide') ||
      lower.includes('kill myself') ||
      lower.includes('end it all') ||
      lower.includes('hurt myself') ||
      lower.includes('आत्महत्या') ||
      lower.includes('मरना')
    ) {
      return language === 'hi'
        ? 'मैं आपकी बात बहुत ध्यान और संवेदनशीलता से सुन रहा हूँ। आप अकेले नहीं हैं, और आपकी ज़िंदगी बहुत महत्वपूर्ण है। कृपया तुरंत Tele-MANAS (14416) या किरण हेल्पलाइन (1800-599-0019) पर निःशुल्क और गोपनीय बात करें। क्या आप चाहेंगे कि हम किसी हेल्पलाइन से जुड़ें?'
        : "I hear how much pain you're in, and I want you to know you don't have to carry this alone. Please reach out right now to a free, confidential professional at Tele-MANAS (14416) or Kiran (1800-599-0019). Would you like me to open the helplines directory for you?";
    }

    if (hasDoc) {
      return language === 'hi'
        ? 'मैंने आपके द्वारा साझा किए गए दस्तावेज़/चित्र को देखा। ऐसा लगता है कि यह आपके दिमाग में चल रहे विचारों को व्यक्त कर रहा है। क्या आप इसके बारे में थोड़ा और विस्तार से बताना चाहेंगे?'
        : "I've reviewed your attached notes. It looks like you've been carrying quite a lot of complex thoughts. Let's take it one step at a time — what part feels heaviest to you right now?";
    }

    if (lower.includes('exam') || lower.includes('study') || lower.includes('परीक्षा')) {
      return language === 'hi'
        ? 'परीक्षा का दबाव वाकई बहुत भारी लग सकता है, खासकर जब उम्मीदें बहुत हों। याद रखें, परीक्षा आपकी बुद्धिमत्ता या योग्यता का एकमात्र मापदंड नहीं है। क्या हम 3 मिनट का बॉक्स ब्रीदिंग अभ्यास करें, ताकि आपका मन शांत हो सके?'
        : "Exam pressure can feel really intense, especially when expectations are high. Remember that feeling anxious is a natural reaction, but you don't have to tackle everything in one go. Would you like to do a quick 3-minute Box Breathing exercise together to settle your mind?";
    }

    if (lower.includes('sleep') || lower.includes('tired') || lower.includes('नींद')) {
      return language === 'hi'
        ? 'जब दिमाग में बहुत सारे विचार चल रहे हों, तो सोना मुश्किल हो जाता है। 4-7-8 श्वास तकनीक आपके तंत्रिका तंत्र को शांत करने में मदद कर सकती है। क्या आप इसे आजमाना चाहेंगे?'
        : "Restlessness at night usually happens when our nervous system is still on high alert. The 4-7-8 breathing rhythm is clinically proven to help slow your heart rate and prepare for deep sleep. Shall we try it?";
    }

    if (lower.includes('alone') || lower.includes('lonely') || lower.includes('अकेला')) {
      return language === 'hi'
        ? 'अकेलापन महसूस होना बहुत स्वाभाविक है, लेकिन मैं यहाँ आपके साथ हूँ। बिना किसी झिझक के अपनी भावनाएं साझा करें।'
        : "Loneliness can feel very quiet and heavy, but I'm right here with you without any judgment. Take all the time you need to share what's on your heart.";
    }

    return language === 'hi'
      ? 'मैं आपकी बात समझ रहा हूँ। अपनी गति से आगे बढ़ें। आप जो भी महसूस कर रहे हैं, वह पूरी तरह से मान्य है। क्या आप इस भावना को और स्पष्ट करना चाहेंगे?'
      : "Thank you for sharing that with me. What you're experiencing is completely valid. Let's explore gentle ways to navigate this together — what would feel most supportive for you right now?";
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend !== undefined ? textToSend : inputVal).trim();
    if (!text && !attachedFile) return;

    if (!activeConvId) {
      handleNewConversation();
    }

    // 1. Append User Message
    const userMsg = MockBackendEngine.sendMessage(
      activeConvId,
      'user',
      text || (attachedFile ? `[Attached: ${attachedFile.name}]` : ''),
      attachedFile || undefined
    );

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    const currentAttachment = attachedFile;
    setAttachedFile(null);
    setIsTyping(true);

    // 2. Query Google Gemini 2.5 Flash API with safety guardrails
    const historyForGemini = [
      ...messages.map((m) => ({
        role: m.role as 'user' | 'model' | 'assistant',
        content: m.content,
        attachmentUrl: m.attachment_url,
        attachmentType: m.attachment_type,
      })),
      { 
        role: 'user' as const, 
        content: text || (currentAttachment ? `[Attached: ${currentAttachment.name}]` : ''),
        attachmentUrl: currentAttachment?.url,
        attachmentType: currentAttachment?.type,
      },
    ];

    generateCompanionReply(historyForGemini, language as 'en' | 'hi').then((res) => {
      const assistantMsg = MockBackendEngine.sendMessage(
        activeConvId,
        'assistant',
        res.text
      );
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
      setConversations(MockBackendEngine.getConversations());
    }).catch(() => {
      const fallbackText = generateGeminiResponse(text, !!currentAttachment);
      const assistantMsg = MockBackendEngine.sendMessage(
        activeConvId,
        'assistant',
        fallbackText
      );
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
      setConversations(MockBackendEngine.getConversations());
    });
  };

  const activeConv = conversations.find((c) => c.id === activeConvId);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 h-[calc(100vh-120px)] flex flex-col md:flex-row gap-6 animate-fade-rise">
      {/* SIDEBAR: CONVERSATION LIST (Desktop) */}
      <div className="hidden md:flex flex-col w-80 bg-white rounded-3xl border border-stone-200/90 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] shrink-0">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="font-serif text-xl text-black tracking-tight">{t('nav_chat')}</h3>
          <button
            type="button"
            onClick={handleNewConversation}
            aria-label={t('chat_new_conv')}
            className="w-8 h-8 rounded-full bg-black hover:bg-stone-800 text-white flex items-center justify-center transition-transform hover:scale-105 cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setActiveConvId(conv.id)}
              className={`p-3.5 rounded-2xl transition-all cursor-pointer flex items-center justify-between gap-2 group ${
                activeConvId === conv.id
                  ? 'bg-stone-900 text-white shadow-md'
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-900 border border-stone-100'
              }`}
            >
              <div className="truncate flex-1">
                <p className="text-xs font-semibold truncate">{conv.title || 'Conversation'}</p>
                <p
                  className={`text-[10px] truncate ${
                    activeConvId === conv.id ? 'text-stone-400' : 'text-stone-500'
                  }`}
                >
                  {conv.last_message_preview || 'No messages yet'}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteConversation(conv.id);
                }}
                className={`opacity-0 group-hover:opacity-100 p-1.5 rounded-full transition-opacity cursor-pointer ${
                  activeConvId === conv.id
                    ? 'hover:bg-stone-800 text-stone-400 hover:text-rose-300'
                    : 'hover:bg-stone-200 text-stone-400 hover:text-rose-600'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CHAT WINDOW */}
      <div className="flex-1 bg-white rounded-3xl border border-stone-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between bg-stone-50/60">
          <div className="flex items-center gap-3.5">
            <AIBotAvatar size="md" animate={true} />
            <div>
              <h2 className="font-serif text-xl text-black leading-tight">
                {activeConv?.title || t('chat_header_title')}
              </h2>
              <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t('chat_header_status')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleNewConversation}
              className="md:hidden p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-black text-xs font-medium cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="py-12 text-center max-w-md mx-auto">
              <AIBotAvatar size="lg" animate={true} className="mx-auto mb-4" />
              <h3 className="font-serif text-2xl text-black mb-1">
                {language === 'hi' ? 'नमस्ते! मैं आपकी क्या मदद कर सकता हूँ?' : 'Hi there! How can I support you today?'}
              </h3>
              <p className="text-xs text-[#6F6F6F] mb-6 leading-relaxed">
                {language === 'hi'
                  ? 'आप परीक्षा तनाव, अकेलापन, या किसी भी बात को लेकर निसंकोच साझा कर सकते हैं।'
                  : 'Feel free to discuss study pressure, sleeplessness, or anything on your mind in complete privacy.'}
              </p>

              {/* Reflection Suggestion Chips */}
              <div className="space-y-2 text-left">
                <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider block mb-1">
                  {t('chat_suggestions_title')}
                </span>
                <button
                  type="button"
                  onClick={() => handleSendMessage(t('chat_chip_exam_stress'))}
                  className="w-full p-3 rounded-2xl border border-stone-200 hover:border-black bg-stone-50 hover:bg-white text-xs text-stone-800 text-left transition-all cursor-pointer shadow-xs"
                >
                  "{t('chat_chip_exam_stress')}"
                </button>
                <button
                  type="button"
                  onClick={() => handleSendMessage(t('chat_chip_breathing'))}
                  className="w-full p-3 rounded-2xl border border-stone-200 hover:border-black bg-stone-50 hover:bg-white text-xs text-stone-800 text-left transition-all cursor-pointer shadow-xs"
                >
                  "{t('chat_chip_breathing')}"
                </button>
                <button
                  type="button"
                  onClick={() => handleSendMessage(t('chat_chip_sleep'))}
                  className="w-full p-3 rounded-2xl border border-stone-200 hover:border-black bg-stone-50 hover:bg-white text-xs text-stone-800 text-left transition-all cursor-pointer shadow-xs"
                >
                  "{t('chat_chip_sleep')}"
                </button>
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 max-w-full ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && <AIBotAvatar size="sm" className="mt-1 shrink-0" />}

                  <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-[75%]`}>
                    <div
                      className={`rounded-3xl p-4 sm:p-5 leading-relaxed text-xs sm:text-sm shadow-sm ${
                        isUser
                          ? 'bg-black text-white rounded-br-sm'
                          : 'bg-stone-100/90 text-stone-900 rounded-bl-sm border border-stone-200/60'
                      }`}
                    >
                      {/* Attachment preview if present */}
                      {msg.attachment_name && (
                        <div
                          className={`p-2.5 rounded-2xl mb-3 flex items-center gap-2.5 text-xs ${
                            isUser ? 'bg-white/15 text-stone-100' : 'bg-white border border-stone-200 text-stone-800'
                          }`}
                        >
                          {msg.attachment_type === 'image' ? (
                            <ImageIcon className="w-4 h-4 text-purple-400 shrink-0" />
                          ) : (
                            <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          <span className="truncate font-medium">{msg.attachment_name}</span>
                        </div>
                      )}

                      <p className="whitespace-pre-wrap">{msg.content}</p>

                      {/* Immediate Helpline Action Card if Crisis / Helpline mentioned */}
                      {!isUser &&
                        (msg.content.includes('14416') ||
                          msg.content.includes('1800-599-0019') ||
                          msg.content.includes('112') ||
                          msg.content.includes('हेल्पलाइन') ||
                          msg.content.includes('helpline')) && (
                          <div className="mt-3.5 pt-3 border-t border-rose-200/80 bg-rose-50/70 -mx-2 -mb-2 p-3 rounded-2xl">
                            <div className="flex items-center gap-1.5 text-rose-800 font-semibold text-xs mb-2">
                              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                              <span>
                                {language === 'hi'
                                  ? '24×7 आपातकालीन सहायता (निःशुल्क व गोपनीय)'
                                  : '24×7 Emergency Support (Free & Confidential)'}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <a
                                href="tel:14416"
                                className="flex items-center justify-between p-2 rounded-xl bg-white border border-rose-200 hover:border-rose-400 text-rose-900 text-xs font-medium shadow-2xs hover:scale-[1.02] transition-transform"
                              >
                                <span>📞 Tele-MANAS</span>
                                <span className="font-bold bg-rose-100 text-rose-800 px-2 py-0.5 rounded-md">
                                  14416
                                </span>
                              </a>
                              <a
                                href="tel:18005990019"
                                className="flex items-center justify-between p-2 rounded-xl bg-white border border-rose-200 hover:border-rose-400 text-rose-900 text-xs font-medium shadow-2xs hover:scale-[1.02] transition-transform"
                              >
                                <span>📞 Kiran Helpline</span>
                                <span className="font-bold bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded-md text-[10px]">
                                  1800-599-0019
                                </span>
                              </a>
                            </div>
                            <button
                              type="button"
                              onClick={onOpenHelplines}
                              className="mt-2.5 w-full py-1.5 text-center text-xs font-medium text-rose-700 hover:text-rose-900 hover:underline cursor-pointer"
                            >
                              {language === 'hi'
                                ? '→ सभी प्रमाणित राष्ट्रीय हेल्पलाइन देखें'
                                : '→ View All Verified National Helplines Directory'}
                            </button>
                          </div>
                        )}
                    </div>

                    <span className="text-[10px] text-stone-400 mt-1 px-1">
                      {new Date(msg.created_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              );
            })
          )}

          {/* Animated Multi-Dot Chat Loader with Cool AI Bot Avatar */}
          {isTyping && (
            <div className="flex items-start gap-2.5 pl-1 py-1">
              <AIBotAvatar size="sm" animate={true} className="mt-1" />
              <div className="cir-load" role="status" aria-live="polite">
                <span className="cir-load__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="cir-load__text">
                  {language === 'hi' ? 'उत्तर तैयार किया जा रहा है...' : 'Drafting your reply...'}
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-stone-200 bg-white">
          {/* Pending Attachment Chip */}
          {attachedFile && (
            <div className="mb-2.5 inline-flex items-center gap-2 bg-stone-100 border border-stone-300 rounded-full px-3 py-1 text-xs text-stone-800">
              <FileText className="w-3.5 h-3.5 text-emerald-600" />
              <span className="truncate max-w-[200px]">{attachedFile.name}</span>
              <button
                type="button"
                onClick={() => setAttachedFile(null)}
                className="text-stone-400 hover:text-black font-bold ml-1 cursor-pointer"
              >
                ×
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-full p-1.5 focus-within:ring-2 focus-within:ring-black/20 focus-within:border-black/50 transition-all"
          >
            {/* Attachment Button */}
            <button
              type="button"
              onClick={() => setIsAttachModalOpen(true)}
              title={t('chat_attach_title')}
              aria-label={t('chat_attach_title')}
              className="p-2.5 rounded-full hover:bg-stone-200 text-stone-600 hover:text-black transition-colors cursor-pointer"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            {/* Input Field */}
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={t('chat_placeholder')}
              className="flex-1 bg-transparent px-2 py-1 text-xs sm:text-sm text-stone-900 focus:outline-none placeholder:text-stone-400"
            />

            {/* Send Button */}
            <button
              type="submit"
              disabled={!inputVal.trim() && !attachedFile}
              aria-label={t('chat_send')}
              className="p-2.5 rounded-full bg-black hover:bg-stone-800 disabled:bg-stone-300 text-white transition-all hover:scale-105 disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Attachment Upload Modal */}
      <AttachmentModal
        isOpen={isAttachModalOpen}
        onClose={() => setIsAttachModalOpen(false)}
        onAttach={(file) => setAttachedFile(file)}
      />
    </div>
  );
};
