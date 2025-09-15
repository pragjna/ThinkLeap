import React, { useState, useEffect, useCallback } from 'react';
import { Chat } from "@google/genai";
import { ChatMessage, Sender, Subject, Badge } from './types';
import { startChatSession, sendMessage, generateImage } from './services/geminiService';
import { badges } from './badges';
import SubjectSelector from './components/SubjectSelector';
import ChatWindow from './components/ChatWindow';
import InputBar from './components/InputBar';
import BadgesModal from './components/BadgesModal';

// Web Speech API for voice input
const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
let recognition: SpeechRecognition | null = null;
if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
}

const App: React.FC = () => {
    const [currentSubject, setCurrentSubject] = useState<Subject | null>(null);
    const [chatSession, setChatSession] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState('');
    
    // Voice input state
    const [isListening, setIsListening] = useState(false);

    // Gamification state
    const [totalXP, setTotalXP] = useState(0);
    const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
    const [showBadgesModal, setShowBadgesModal] = useState(false);
    const [newBadgeEarned, setNewBadgeEarned] = useState<Badge | null>(null);

    const processXP = useCallback((responseText: string) => {
        const xpRegex = /\+(\d+)\s*XP/i;
        const match = responseText.match(xpRegex);
        if (match && match[1]) {
            const earnedXP = parseInt(match[1], 10);
            setTotalXP(currentXP => {
                const newTotalXP = currentXP + earnedXP;
                const newlyUnlocked = badges.find(badge => newTotalXP >= badge.threshold && !unlockedBadges.includes(badge.id));
                if (newlyUnlocked) {
                    setUnlockedBadges(prev => [...prev, newlyUnlocked.id]);
                    setNewBadgeEarned(newlyUnlocked);
                    setTimeout(() => setNewBadgeEarned(null), 5000);
                }
                return newTotalXP;
            });
        }
        return responseText.replace(xpRegex, '').trim();
    }, [unlockedBadges]);

    const processAIResponse = useCallback(async (response: string, aiMessageId: number | string) => {
        let processedText = processXP(response);

        const imageRegex = /\[generate_image:\s*(.*?)]/;
        const imageMatch = processedText.match(imageRegex);

        if (imageMatch && imageMatch[1]) {
            const imagePrompt = imageMatch[1];
            processedText = processedText.replace(imageRegex, '').trim();

            setMessages(prev => prev.map(msg => msg.id === aiMessageId ? { ...msg, text: processedText, isImageLoading: true } : msg));

            try {
                const imageUrl = await generateImage(imagePrompt);
                setMessages(prev => prev.map(msg => msg.id === aiMessageId ? { ...msg, imageUrl, isImageLoading: false } : msg));
            } catch (error) {
                console.error("Image generation failed:", error);
                setMessages(prev => prev.map(msg => msg.id === aiMessageId ? { ...msg, text: `${processedText}\n\n(Sorry, I couldn't draw a picture right now.)`, isImageLoading: false } : msg));
            }
        } else {
            setMessages(prev => prev.map(msg => msg.id === aiMessageId ? { ...msg, text: processedText } : msg));
        }
    }, [processXP]);
    
    const handleSendMessage = useCallback(async (message: string) => {
        if (!chatSession || isLoading || !message.trim()) return;

        const userMessage: ChatMessage = { id: Date.now(), text: message, sender: Sender.User };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const response = await sendMessage(chatSession, message);
            const aiMessageId = Date.now() + 1;
            const aiMessage: ChatMessage = { id: aiMessageId, text: '', sender: Sender.AI };
            setMessages(prev => [...prev, aiMessage]);
            await processAIResponse(response.text, aiMessageId);
        } catch (error) {
            console.error("Failed to send message:", error);
            const errorMessage: ChatMessage = { id: Date.now() + 1, text: "Oops! I'm having a little trouble thinking. Could you try asking again?", sender: Sender.AI };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [chatSession, isLoading, processAIResponse]);
    
    const handleSelectSubject = useCallback(async (subject: Subject) => {
        setCurrentSubject(subject);
        setIsLoading(true);
        setMessages([]);
        try {
            const session = startChatSession(subject);
            setChatSession(session);
            
            // Initial message to get the conversation started
            const response = await sendMessage(session, "Let's start the lesson!");
            const aiMessageId = Date.now();
            const aiMessage: ChatMessage = { id: aiMessageId, text: '', sender: Sender.AI };
            setMessages([aiMessage]);
            await processAIResponse(response.text, aiMessageId);
        } catch (error) {
            console.error("Failed to start chat session:", error);
            const errorMessage: ChatMessage = { id: Date.now(), text: "Sorry, I couldn't start our lesson. Please try selecting the subject again.", sender: Sender.AI };
            setMessages([errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [processAIResponse]);

    const handleMicClick = () => {
        if (!recognition) return;
        if (isListening) {
            recognition.stop();
        } else {
            setInputValue('');
            recognition.start();
        }
    };
    
    useEffect(() => {
        if (!recognition) return;
        
        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setIsListening(false);
        };
        recognition.onresult = (event) => {
            const transcript = Array.from(event.results)
                .map(result => result[0])
                .map(result => result.transcript)
                .join('');
            setInputValue(transcript);
        };
    }, []);

    return (
        <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center font-sans p-4">
            <div className="w-full max-w-4xl h-[90vh] flex flex-col bg-white rounded-2xl shadow-2xl">
                {!currentSubject ? (
                    <SubjectSelector onSelectSubject={handleSelectSubject} />
                ) : (
                    <>
                        <header className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50 rounded-t-2xl">
                            <div className="flex items-center space-x-2">
                                <h1 className="text-2xl font-bold text-gray-800">ThinkLeap</h1>
                                <span className="text-sm font-semibold text-white bg-teal-500 px-3 py-1 rounded-full">{currentSubject}</span>
                            </div>
                            <div className="flex items-center space-x-4">
                               <span className="font-bold text-teal-600 text-lg">XP: {totalXP} ✨</span>
                               <button onClick={() => setShowBadgesModal(true)} className="font-semibold text-purple-600 hover:text-purple-800 transition-colors">
                                  Your Badges 🏆
                               </button>
                            </div>
                        </header>
                        <ChatWindow messages={messages} isLoading={isLoading} />
                        <InputBar
                            onSendMessage={handleSendMessage}
                            isLoading={isLoading}
                            isListening={isListening}
                            onMicClick={handleMicClick}
                            inputValue={inputValue}
                            setInput={setInputValue}
                        />
                    </>
                )}
            </div>
            {showBadgesModal && <BadgesModal unlockedBadges={unlockedBadges} onClose={() => setShowBadgesModal(false)} />}
            {newBadgeEarned && (
                <div className="absolute top-5 right-5 bg-white p-4 rounded-xl shadow-lg border-2 border-yellow-400 flex items-center space-x-3 animate-bounce z-50">
                    <span className="text-4xl">{newBadgeEarned.icon}</span>
                    <div>
                        <p className="font-bold text-gray-800">New Badge Unlocked!</p>
                        <p className="text-gray-600">{newBadgeEarned.name}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default App;
