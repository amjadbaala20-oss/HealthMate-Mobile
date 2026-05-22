import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function ChatScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m HealthMate, your AI health assistant. How can I help you today? You can tell me about your symptoms or ask any health-related questions.',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(inputText),
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();
    
    if (lowerInput.includes('headache') || lowerInput.includes('head pain')) {
      return 'I understand you\'re experiencing a headache. Common causes include stress, dehydration, lack of sleep, or eye strain. I recommend: 1) Rest in a quiet, dark room, 2) Stay hydrated, 3) Apply a cold or warm compress, 4) Consider over-the-counter pain relief. If the headache is severe or persistent, please consult a healthcare professional.';
    }
    
    if (lowerInput.includes('fever') || lowerInput.includes('temperature')) {
      return 'For a fever, make sure to: 1) Get plenty of rest, 2) Stay hydrated by drinking fluids, 3) Take a lukewarm bath, 4) Wear lightweight clothing. If your fever exceeds 103°F (39.4°C) or lasts more than 3 days, please seek medical attention.';
    }
    
    if (lowerInput.includes('stomach') || lowerInput.includes('nausea')) {
      return 'Stomach discomfort can have various causes. Try: 1) Eating bland foods like crackers or toast, 2) Avoiding spicy, fatty, or acidic foods, 3) Staying hydrated with small sips of water, 4) Resting. If symptoms persist or are severe, please consult a doctor.';
    }
    
    if (lowerInput.includes('tired') || lowerInput.includes('fatigue') || lowerInput.includes('exhausted')) {
      return 'Fatigue can be caused by many factors including lack of sleep, stress, poor nutrition, or medical conditions. Consider: 1) Establishing a regular sleep schedule, 2) Eating a balanced diet, 3) Staying hydrated, 4) Regular moderate exercise, 5) Managing stress. If fatigue persists, please consult a healthcare provider.';
    }
    
    return 'Thank you for sharing that with me. While I can provide general health information, it\'s important to remember that I\'m an AI assistant and not a substitute for professional medical advice. For specific medical concerns, please consult with a qualified healthcare professional. Is there anything else I can help you with?';
  };

  const quickPrompts = [
    'I have a headache',
    'I feel very tired',
    'I have stomach pain',
    'I have a fever',
  ];

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>AI Health Assistant</Text>
            <View style={styles.statusIndicator}>
              <View style={[styles.statusDot, styles.statusDotActive]} />
              <Text style={styles.statusText}>Online</Text>
            </View>
          </View>
          <View style={{ width: 50 }} />
        </View>

        {/* Messages */}
        <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
          {messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageWrapper,
                message.isUser ? styles.messageWrapperUser : styles.messageWrapperAI,
              ]}
            >
              <View
                style={[
                  styles.messageBubble,
                  message.isUser ? styles.messageBubbleUser : styles.messageBubbleAI,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    message.isUser ? styles.messageTextUser : styles.messageTextAI,
                  ]}
                >
                  {message.text}
                </Text>
              </View>
              <Text style={styles.messageTime}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>
          ))}
          
          {isTyping && (
            <View style={styles.messageWrapper}>
              <View style={[styles.messageBubble, styles.messageBubbleAI]}>
                <View style={styles.typingIndicator}>
                  <View style={styles.typingDot} />
                  <View style={styles.typingDot} />
                  <View style={styles.typingDot} />
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Quick Prompts */}
        <ScrollView horizontal style={styles.quickPromptsContainer} showsHorizontalScrollIndicator={false}>
          {quickPrompts.map((prompt, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickPrompt}
              onPress={() => setInputText(prompt)}
            >
              <Text style={styles.quickPromptText}>{prompt}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type your health question..."
            placeholderTextColor="#6B7280"
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!inputText.trim()}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ This is for general guidance only. Not a substitute for professional medical advice.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(116, 209, 220, 0.2)',
  },
  backButton: {
    fontSize: 16,
    color: '#74d1dc',
    fontWeight: '600',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6B7280',
  },
  statusDotActive: {
    backgroundColor: '#10B981',
  },
  statusText: {
    fontSize: 12,
    color: '#10B981',
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  messageWrapper: {
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  messageWrapperUser: {
    alignItems: 'flex-end',
  },
  messageWrapperAI: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
  },
  messageBubbleUser: {
    backgroundColor: '#74d1dc',
    borderBottomRightRadius: 4,
  },
  messageBubbleAI: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  messageTextUser: {
    color: '#000000',
  },
  messageTextAI: {
    color: '#FFFFFF',
  },
  messageTime: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  typingIndicator: {
    flexDirection: 'row',
    gap: 4,
    paddingVertical: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#74d1dc',
  },
  quickPromptsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  quickPrompt: {
    backgroundColor: 'rgba(116, 209, 220, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
  },
  quickPromptText: {
    color: '#74d1dc',
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(116, 209, 220, 0.2)',
  },
  input: {
    flex: 1,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: 'rgba(116, 209, 220, 0.3)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 16,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#74d1dc',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
  disclaimer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'rgba(234, 179, 8, 0.1)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(234, 179, 8, 0.3)',
  },
  disclaimerText: {
    fontSize: 12,
    color: '#FBBF24',
    textAlign: 'center',
  },
});
