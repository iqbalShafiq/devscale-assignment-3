import { createFileRoute } from "@tanstack/react-router";
import { useChat } from "@anvia/react";
import { useEffect, useRef, useState, type FormEvent } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const wasStreamingRef = useRef(false);
  const { send, messages, status } = useChat({
    endpoint: "http://localhost:4001/chat",
  });

  const isStreaming = status === "streaming";

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (wasStreamingRef.current && status !== "streaming") {
      inputRef.current?.focus();
    }

    wasStreamingRef.current = status === "streaming";
  }, [status]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = input.trim();
    if (!text || isStreaming) return;

    void send(text);
    setInput("");
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-neutral-50 text-neutral-900">
      <header className="border-b border-neutral-200 bg-white px-4 py-4">
        <div className="mx-auto w-full max-w-2xl">
          <h1 className="text-lg font-semibold">Chat</h1>
          <p className="text-sm text-neutral-500">Ask anything to get started.</p>
        </div>
      </header>

      <main className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col px-4 py-4">
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-4">
          {messages.length === 0 ? (
            <p className="m-auto text-sm text-neutral-400">
              No messages yet. Send one below.
            </p>
          ) : (
            messages.map((message) => {
              const isUser = message.role === "user";

              return message.parts.map((part) => {
                if (part.type !== "text" || !part.text) return null;

                return (
                  <div
                    key={`${message.id}-${part.id}`}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? "bg-neutral-900 text-white"
                          : "bg-neutral-100 text-neutral-900"
                      }`}
                    >
                      {part.text}
                    </div>
                  </div>
                );
              });
            })
          )}

          {isStreaming ? (
            <p className="text-xs text-neutral-400">Assistant is typing...</p>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex shrink-0 gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type a message..."
            disabled={isStreaming}
            className="min-h-11 flex-1 rounded-xl border border-neutral-300 bg-white px-4 text-sm outline-none transition focus:border-neutral-500 disabled:cursor-not-allowed disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!input.trim() || isStreaming}
            className="min-h-11 rounded-xl bg-neutral-900 px-5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </main>
    </div>
  );
}
