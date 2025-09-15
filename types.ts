export enum Sender {
    User = 'USER',
    AI = 'AI',
}

export interface ChatMessage {
    id: number | string;
    text: string;
    sender: Sender;
    imageUrl?: string;
    isImageLoading?: boolean;
}

export enum Subject {
    Math = 'Math',
    Science = 'Science',
    English = 'English',
    SocialStudies = 'Social Studies',
    Coding = 'Coding',
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string; // emoji
    threshold: number; // XP needed to unlock
}
