import React, { useState } from 'react';
import ChatList from './ChatList';
import ChatView from './ChatView';

const ChatPage: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);

  if (selectedConversation) {
    return (
      <div className="h-[calc(100vh-120px)] md:h-[calc(100vh-80px)]">
        <ChatView
          conversationId={selectedConversation}
          onBack={() => setSelectedConversation(null)}
        />
      </div>
    );
  }

  return (
    <div className="animate-in">
      <div className="p-4 border-b border-border">
        <h1 className="text-xl font-bold text-foreground">Mensagens</h1>
      </div>
      <ChatList onSelectConversation={setSelectedConversation} />
    </div>
  );
};

export default ChatPage;
