
import React, { useState, useEffect } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Message {
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

const predefinedConversation: Message[] = [
  {
    sender: "user",
    text: "I'm really interested in computer science, but not sure if I should pursue it.",
    timestamp: new Date(Date.now() - 600000),
  },
  {
    sender: "ai",
    text: "Based on your assessment, you show strong analytical abilities that align well with computer science. Are there specific areas within CS that interest you, like AI, software development, or cybersecurity?",
    timestamp: new Date(Date.now() - 540000),
  },
  {
    sender: "user",
    text: "I think AI sounds exciting! What should I know about that path?",
    timestamp: new Date(Date.now() - 480000),
  },
  {
    sender: "ai",
    text: "Great choice! For AI, I recommend focusing on mathematics (especially calculus and statistics) and building strong programming skills. Are you more interested in the research side or application development?",
    timestamp: new Date(Date.now() - 420000),
  },
];

const ChatPreview = () => {
  const [messages, setMessages] = useState<Message[]>(predefinedConversation);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const newUserMessage: Message = {
      sender: "user",
      text: input,
      timestamp: new Date(),
    };

    setMessages([...messages, newUserMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        sender: "ai",
        text: "That's a great question! Based on your skills and interests, let me provide you with a personalized recommendation for your career path.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="w-full max-w-md mx-auto rounded-xl overflow-hidden border border-gray-200 backdrop-blur-card shadow-card transition-all duration-300 hover:shadow-hover">
      <div className="bg-purple-600 text-white p-3">
        <h3 className="text-sm font-medium">Career Pathfinder AI</h3>
      </div>
      <div className="h-80 overflow-y-auto p-4 bg-gray-50/80">
        {messages.map((message, index) => (
          <div
            key={index}
            className={cn(
              "max-w-[80%] mb-3 animate-fade-in",
              message.sender === "user" ? "ml-auto" : "mr-auto"
            )}
          >
            <div
              className={cn(
                "rounded-xl p-3 shadow-subtle",
                message.sender === "user"
                  ? "bg-purple-600 text-white rounded-tr-none"
                  : "bg-white text-gray-800 rounded-tl-none"
              )}
            >
              <p className="text-sm">{message.text}</p>
            </div>
            <p
              className={cn(
                "text-xs mt-1",
                message.sender === "user" ? "text-right" : "text-left",
                "text-gray-500"
              )}
            >
              {formatTime(message.timestamp)}
            </p>
          </div>
        ))}
        {isTyping && (
          <div className="max-w-[80%] mr-auto">
            <div className="rounded-xl rounded-tl-none bg-white text-gray-800 p-3 shadow-subtle">
              <div className="flex space-x-1">
                <div className="h-2 w-2 rounded-full bg-gray-300 animate-pulse"></div>
                <div className="h-2 w-2 rounded-full bg-gray-300 animate-pulse delay-150"></div>
                <div className="h-2 w-2 rounded-full bg-gray-300 animate-pulse delay-300"></div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="p-3 border-t border-gray-200 bg-white">
        <div className="flex items-center">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your career options..."
            className="flex-1 bg-gray-50 border-gray-200"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSendMessage();
              }
            }}
          />
          <Button
            size="icon"
            variant="ghost"
            className="ml-2 text-purple-600 hover:text-purple-700 hover:bg-purple-50"
            onClick={handleSendMessage}
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatPreview;
