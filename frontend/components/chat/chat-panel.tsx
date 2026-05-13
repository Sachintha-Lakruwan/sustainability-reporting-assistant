"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessage } from "@/components/chat/chat-message";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { sendChat } from "@/lib/api";
import type {
  ChatMessage as ChatMessageType,
  SectionId,
} from "@/lib/types";

const DEFAULT_SUGGESTIONS = [
  "What are the required disclosures for this section?",
  "Help me draft a sample paragraph.",
  "What information is currently missing?",
];

export function ChatPanel({
  sectionId,
  sectionTitle,
}: {
  sectionId: SectionId;
  sectionTitle: string;
}) {
  const [messages, setMessages] = useState<ChatMessageType[]>([
    {
      role: "assistant",
      content: `Hi! I can help you draft and check the ${sectionTitle} section of your SLFRS report. Ask me anything about the rules, your uploaded data, or what to include.`,
    },
  ]);
  const [suggestions, setSuggestions] =
    useState<string[]>(DEFAULT_SUGGESTIONS);
  const [pending, setPending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, pending]);

  async function send(text: string) {
    const userMessage: ChatMessageType = { role: "user", content: text };
    const history = messages;
    setMessages((m) => [...m, userMessage]);
    setPending(true);

    try {
      const response = await sendChat(text, history, sectionId);
      setMessages((m) => [...m, response.reply]);
      if (response.suggestions.length > 0) {
        setSuggestions(response.suggestions);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Chat request failed");
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Sorry — I couldn't reach the assistant. Please try again in a moment.",
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  return (
    <Card className="flex h-[calc(100vh-10rem)] min-h-[560px] flex-col overflow-hidden">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <CardTitle className="text-base">Assistant</CardTitle>
            <CardDescription>Context: {sectionTitle}</CardDescription>
          </div>
        </div>
      </CardHeader>

      <Separator />

      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
      >
        {messages.map((message, idx) => (
          <ChatMessage key={idx} message={message} />
        ))}
        {pending && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            Assistant is thinking...
          </div>
        )}
      </div>

      {suggestions.length > 0 && (
        <div className="border-t bg-muted/30 px-4 py-3">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Suggested
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestions.slice(0, 3).map((s) => (
              <Button
                key={s}
                size="sm"
                variant="outline"
                className="h-auto whitespace-normal py-1 text-left text-xs"
                onClick={() => send(s)}
                disabled={pending}
              >
                {s}
              </Button>
            ))}
          </div>
        </div>
      )}

      <Separator />

      <div className="bg-card p-4">
        <ChatInput onSend={send} disabled={pending} />
      </div>
    </Card>
  );
}
