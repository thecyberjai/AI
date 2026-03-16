"use client";

import { useChat } from "ai/react";
import { useEffect, useRef } from "react";
import { Send, Bot, User, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit, setMessages, isLoading } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-[#0E0E10] text-[#E0E0E0] font-sans selection:bg-purple-500/30">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#141417]/80 backdrop-blur-md sticky top-0 z-10 w-full">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white">Cyberjai Assistente</h1>
            <p className="text-xs text-white/50 font-medium">Powered by Groq Llama 3</p>
          </div>
        </div>
        <button
          onClick={() => setMessages([])}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          title="Clear Chat"
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">Clear</span>
        </button>
      </header>

      {/* Messages Area */}
      <main className="flex-1 overflow-y-auto w-full p-4 sm:p-6 lg:p-8 custom-scrollbar">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600/20 to-blue-500/20 flex items-center justify-center border border-white/10 shadow-2xl">
                <Bot className="w-8 h-8 text-purple-400" />
              </div>
              <h2 className="text-2xl font-semibold text-white">How can I help you today?</h2>
              <p className="text-white/50 max-w-sm">
                Ask Cyberjai Assistente anything. I can help you with coding, writing, learning, and much more.
              </p>
            </motion.div>
          )}

          <AnimatePresence>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, filter: "blur(4px)" }}
                className={`flex gap-4 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div
                  className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center shadow-sm ${m.role === "user"
                    ? "bg-[#2D2D35] border border-white/5"
                    : "bg-gradient-to-tr from-purple-600 to-blue-500 shadow-purple-500/20"
                    }`}
                >
                  {m.role === "user" ? (
                    <User className="w-5 h-5 text-white/80" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3.5 shadow-sm text-sm sm:text-base leading-relaxed ${m.role === "user"
                    ? "bg-[#2D2D35] text-white border border-white/5 rounded-tr-sm"
                    : "bg-[#1A1A1E] text-white/90 border border-white/5 rounded-tl-sm shadow-xl"
                    }`}
                >
                  {m.role === "user" ? (
                    <div className="whitespace-pre-wrap">{m.content}</div>
                  ) : (
                    <div className="markdown-prose prose-invert max-w-none">
                      <ReactMarkdown
                        components={{
                          // eslint-disable-next-line @typescript-eslint/no-explicit-any
                          code({ inline, className, children, ...props }: any) {
                            const match = /language-(\w+)/.exec(className || "");
                            return !inline && match ? (
                              <div className="rounded-lg overflow-hidden my-4 border border-white/10 shadow-lg">
                                <div className="flex items-center justify-between px-4 py-2 bg-[#25252b] border-b border-white/5">
                                  <span className="text-xs font-mono text-white/50 lowercase">{match[1]}</span>
                                </div>
                                <SyntaxHighlighter
                                  {...props}
                                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                  style={vscDarkPlus as any}
                                  language={match[1]}
                                  PreTag="div"
                                  className="!m-0 !bg-[#1A1A1E] text-[13px]"
                                >
                                  {String(children).replace(/\n$/, "")}
                                </SyntaxHighlighter>
                              </div>
                            ) : (
                              <code {...props} className="bg-white/10 text-purple-300 rounded px-1.5 py-0.5 text-sm font-mono">
                                {children}
                              </code>
                            );
                          },
                        }}
                      >
                        {m.content}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-4"
            >
              <div className="w-8 h-8 shrink-0 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-[#1A1A1E] border border-white/5 rounded-2xl rounded-tl-sm px-5 py-4 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-purple-500/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-purple-500/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-purple-500/50 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} className="h-4" />
        </div>
      </main>

      {/* Input Area */}
      <footer className="w-full p-4 sm:p-6 bg-gradient-to-t from-[#0E0E10] pt-0">
        <div className="max-w-3xl mx-auto relative">
          <form
            onSubmit={handleSubmit}
            className="relative flex items-end w-full border border-white/10 bg-[#1A1A1E] rounded-3xl overflow-hidden shadow-2xl focus-within:border-purple-500/50 focus-within:ring-2 focus-within:ring-purple-500/20 transition-all duration-300"
          >
            <textarea
              value={input}
              onChange={handleInputChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (input.trim() && !isLoading) {
                    const form = e.currentTarget.form;
                    if (form) form.requestSubmit();
                  }
                }
              }}
              placeholder="Message Cyberjai Assistente..."
              className="w-full max-h-48 min-h-[56px] py-4 pl-6 pr-14 bg-transparent text-white placeholder-white/40 focus:outline-none resize-none custom-scrollbar text-sm sm:text-base leading-relaxed"
              rows={1}
              style={{ height: '56px' }}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-2 bottom-2 p-2.5 rounded-2xl bg-white/5 text-white/50 hover:text-white hover:bg-purple-600 disabled:opacity-50 disabled:hover:bg-white/5 disabled:hover:text-white/50 transition-all duration-200 group"
            >
              <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </form>
          <div className="text-center mt-3">
            <span className="text-[11px] text-white/30 truncate">
              AI can make mistakes. Verify important information.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
