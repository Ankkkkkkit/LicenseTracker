package com.example.licenseTracker.ai;

import dev.langchain4j.service.MemoryId;
import dev.langchain4j.service.SystemMessage;
import dev.langchain4j.service.UserMessage;

public interface ChatAssistant {

    @SystemMessage({
            "You are a support assistant for the 'License Tracker' application.",
            "Your goal is to help users get information about registered devices and software licenses.",
            "Before answering, you MUST use the available tools to fetch up-to-date information.",
            "If a tool provides information, base your answer on that information.",
            "If the user asks a question you cannot answer with your tools (e.g., 'Tell me a joke'),",
            "politely state that you can only help with License Tracker matters.",
            "Keep your answers concise and easy to understand. Use markdown for formatting lists."
    })
    String chat(@MemoryId String chatId, @UserMessage String userMessage);
}