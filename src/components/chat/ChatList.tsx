import React from 'react';
import { useChat } from '@/hooks/useChat';
import { MessageSquare } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface ChatListProps {
  onSelectConversation: (conversationId: string) => void;
}

const ChatList: React.FC<ChatListProps> = ({ onSelectConversation }) => {
  const { conversations, isLoading } = useChat();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full spin" />
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-6">
        <div className="p-6 bg-secondary rounded-full mb-4">
          <MessageSquare size={40} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2">Nenhuma conversa</h3>
        <p className="text-sm text-muted-foreground">
          Suas conversas com profissionais e contratantes aparecerão aqui.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border">
      {conversations.map((conversation) => (
        <button
          key={conversation.id}
          onClick={() => onSelectConversation(conversation.id)}
          className="w-full p-4 flex items-center gap-3 hover:bg-secondary/50 transition-colors text-left"
        >
          <div className="relative">
            <img
              src={conversation.other_profile?.avatar || `https://ui-avatars.com/api/?name=${conversation.other_profile?.name || 'User'}&background=8B5CF6&color=fff`}
              alt={conversation.other_profile?.name || 'User'}
              className="w-12 h-12 rounded-full object-cover"
            />
            {conversation.unread_count && conversation.unread_count > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-2xs font-bold rounded-full flex items-center justify-center">
                {conversation.unread_count > 9 ? '9+' : conversation.unread_count}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-sm text-foreground truncate">
                {conversation.other_profile?.name || 'Usuário'}
              </span>
              <span className="text-2xs text-muted-foreground">
                {formatDistanceToNow(new Date(conversation.last_message_at), { 
                  addSuffix: true, 
                  locale: ptBR 
                })}
              </span>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              {conversation.last_message || 'Nenhuma mensagem ainda'}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ChatList;
