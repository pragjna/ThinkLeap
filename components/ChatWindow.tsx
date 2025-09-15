import React, { useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import Message from './Message';
import LoadingSpinner from './LoadingSpinner';
import TutorAvatar from './TutorAvatar';

interface ChatWindowProps {
    messages: ChatMessage[];
    isLoading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    return (
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50 rounded-t-2xl">
            {messages.map((msg) => (
                <Message 
                    key={msg.id} 
                    message={msg}
                />
            ))}
            {isLoading && (
                 <div className="flex items-start gap-3 my-4 justify-start">
                    <TutorAvatar />
                    <div className="bg-white text-gray-800 rounded-2xl rounded-tl-none px-5 py-4 shadow-md">
                        <LoadingSpinner />
                    </div>
                 </div>
            )}
            <div ref={messagesEndRef} />
        </div>
    );
};

export default ChatWindow;
