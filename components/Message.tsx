import React from 'react';
import { ChatMessage, Sender } from '../types';
import TutorAvatar from './TutorAvatar';

interface MessageProps {
    message: ChatMessage;
}

const Message: React.FC<MessageProps> = ({ message }) => {
    const isAI = message.sender === Sender.AI;

    return (
        <div className={`flex items-start gap-3 my-4 ${isAI ? 'justify-start' : 'justify-end'}`}>
            {isAI && <TutorAvatar />}
            <div
                className={`max-w-md lg:max-w-2xl px-5 py-3 rounded-2xl shadow-md break-words ${
                    isAI
                        ? 'bg-white text-gray-800 rounded-tl-none'
                        : 'bg-teal-500 text-white rounded-br-none'
                }`}
            >
                {message.text && <p className="whitespace-pre-wrap">{message.text}</p>}
                {message.isImageLoading && (
                    <div className="mt-2 text-sm text-gray-500 italic">Drawing a picture...</div>
                )}
                {message.imageUrl && (
                    <img
                        src={message.imageUrl}
                        alt="Generated visual aid"
                        className="mt-3 rounded-lg max-w-full h-auto"
                    />
                )}
            </div>
        </div>
    );
};

export default Message;
