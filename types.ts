export type ChatType = 'direct' | 'group' | 'secret';

export interface Reaction {
  emoji: string;
  count: number;
  users: string[];
}

export interface LocationData {
  lat: number;
  lng: number;
  address: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: Date;
  isEncrypted: boolean;
  type: 'text' | 'image' | 'voice' | 'nitro';
  status: 'sent' | 'delivered' | 'read';
  reactions?: Reaction[];
  expiresAt?: number;
  location?: LocationData;
}

export interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage?: string;
  lastMessageTime?: Date;
  type: ChatType;
  unreadCount: number;
  online?: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  status: string;
  isOnline: boolean;
}

export interface Call {
  id: string;
  contactName: string;
  avatar: string;
  type: 'video' | 'audio';
  status: 'incoming' | 'outgoing' | 'missed';
  timestamp: Date;
  duration?: string;
}

export interface AccessibilitySettings {
  enabled: boolean;
  gender: 'male' | 'female';
  fontMode?: 'inter' | 'racing';
}