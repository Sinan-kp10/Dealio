
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Loader2, X } from "lucide-react";
import { generateAiResponse, getAiMessages } from "../services/ai.service";
import type { AiMessageRole } from "../types/ai.types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatMessage {
  id: string;
  role: AiMessageRole;
  content: string;
}

const MAX_MESSAGE_LENGTH = 300;

const ALLOWED_PATHS = new Set([
  "/customer",
  "/customer/quotations",
  "/customer/profile",
  "/customer/settings",
  "/enterprise",
  "/enterprise/quotations",
  "/enterprise/accepted-requests",
  "/enterprise/profile",
  "/enterprise/settings",
  "/enterprise/financial-overview",
]);

export function AiChatWidget() {
  const { pathname } = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [hasLoadedInitial, setHasLoadedInitial] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const shouldScrollToBottomRef = useRef(false);

  useEffect(() => {
    if (!isOpen || hasLoadedInitial) return;

    const loadInitialMessages = async () => {
      setIsLoadingHistory(true);
      try {
        const res = await getAiMessages(undefined, 20);
        if (res.messages.length > 0) {
          setMessages(res.messages);
        }
        setNextCursor(res.nextCursor);
        setHasMore(res.hasMore);
        setHasLoadedInitial(true);
        shouldScrollToBottomRef.current = true;
      } catch {
        setError("Failed to load chat history.");
      } finally {
        setIsLoadingHistory(false);
      }
    };

    loadInitialMessages();
  }, [isOpen, hasLoadedInitial]);

  useEffect(() => {
    if (!isOpen || !hasLoadedInitial) return;
    shouldScrollToBottomRef.current = true;
  }, [isOpen, hasLoadedInitial]);

  useEffect(() => {
    if (!isOpen || !shouldScrollToBottomRef.current || !messagesContainerRef.current) return;
    messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    shouldScrollToBottomRef.current = false;
  }, [messages.length, isLoading, isOpen]);

  const handleScroll = async () => {
    const el = messagesContainerRef.current;
    if (!el || el.scrollTop > 20 || !hasMore || isLoadingMore || !nextCursor) return;

    const prevScrollHeight = el.scrollHeight;
    setIsLoadingMore(true);
    try {
      const res = await getAiMessages(nextCursor, 20);
      setMessages((prev) => [...res.messages, ...prev]);
      setNextCursor(res.nextCursor);
      setHasMore(res.hasMore);
      requestAnimationFrame(() => {
        if (messagesContainerRef.current) {
          messagesContainerRef.current.scrollTop =
            messagesContainerRef.current.scrollHeight - prevScrollHeight;
        }
      });
    } catch {
      setError("Failed to load older messages.");
    } finally {
      setIsLoadingMore(false);
    }
  };

  if (!ALLOWED_PATHS.has(pathname)) {
    return null;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmed = input.trim();

    if (!trimmed || trimmed.length > MAX_MESSAGE_LENGTH || isLoading) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "USER",
      content: trimmed,
    };

    shouldScrollToBottomRef.current = true;
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setError(null);
    setIsLoading(true);
    try {
      const response = await generateAiResponse({
        message: trimmed,
      });

      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "AI_ASSISTANT",
        content: response,
      };

      shouldScrollToBottomRef.current = true;
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setError("Unable to get a response. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-6 sm:right-8 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="w-[calc(100vw-3rem)] sm:w-[380px] h-[480px] max-h-[calc(100vh-6.5rem)] bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-[#244673] text-white px-4 py-3.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/favicon.png"
                alt="Dealio AI"
                className="w-8 h-8 rounded-full object-contain bg-white p-1 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight truncate">
                  Dealio AI Assistant
                </p>
                <p className="text-[11px] text-blue-100/80 leading-tight">
                  Online
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI chat"
              className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div
            ref={messagesContainerRef}
            onScroll={handleScroll}
            className="custom-scrollbar flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]/55"
          >
            {(isLoadingHistory || isLoadingMore) && (
              <div className="flex justify-center py-1">
                <Loader2 className="w-4 h-4 animate-spin text-[#244673]" />
              </div>
            )}
            {!isLoadingHistory && messages.length === 0 && (
              <div className="flex justify-start">
                <div className="max-w-[82%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed bg-white text-[#0F1D2F] border border-slate-200/80 shadow-2xs">
                  Hi! I&apos;m your Dealio AI Assistant. How can I help you today?
                </div>
              </div>
            )}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "USER" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.role === "USER"
                      ? "bg-[#244673] text-white rounded-br-sm"
                      : "bg-white text-[#0F1D2F] border border-slate-200/80 rounded-bl-sm shadow-2xs"
                  }`}
                >
                  {msg.role === "AI_ASSISTANT" ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                        ul: ({ children }) => (
                          <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>
                        ),
                        ol: ({ children }) => (
                          <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>
                        ),
                        strong: ({ children }) => (
                          <strong className="font-semibold">{children}</strong>
                        ),
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white text-slate-500 border border-slate-200/80 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs sm:text-sm flex items-center gap-2">
                  <span className="animate-pulse">Thinking</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#244673]/70 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#244673]/70 animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#244673]/70 animate-bounce [animation-delay:0.3s]" />
                  </span>
                </div>
              </div>
            )}

            {error && (
              <p className="text-xs text-red-500 text-center">{error}</p>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white/90 border-t border-slate-200/70 flex flex-col gap-1.5 shrink-0"
          >
            {input.trim().length > MAX_MESSAGE_LENGTH && (
              <p className="text-[11px] text-red-500 px-1">
                Message cannot exceed {MAX_MESSAGE_LENGTH} characters ({input.trim().length}/{MAX_MESSAGE_LENGTH})
              </p>
            )}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                disabled={isLoading}
                className={`flex-1 h-10 px-3.5 rounded-xl bg-slate-50/90 border text-xs sm:text-sm text-[#0F1D2F] placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:opacity-60 ${
                  input.trim().length > MAX_MESSAGE_LENGTH
                    ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                    : "border-slate-200/90 focus:ring-[#244673]/20 focus:border-[#244673]"
                }`}
              />

              <button
                type="submit"
                disabled={!input.trim() || input.trim().length > MAX_MESSAGE_LENGTH || isLoading}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-[#244673] hover:bg-[#1c375b] disabled:opacity-50 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle AI Assistant"
        className="w-20 h-20 sm:w-24 sm:h-24 bg-transparent border-0 p-0 animate-[bounce_5s_ease-in-out_infinite] hover:scale-110 transition-transform duration-300 flex items-center justify-center cursor-pointer"
      >
        <img
          src="/ai-agent-image.webp"
          alt="AI Assistant"
          className="w-full h-full object-contain"
        />
      </button>
    </div>
  );
}
