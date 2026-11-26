import { useState } from 'react';
import { Search, Send } from 'lucide-react';
import { mockConversations, mockMessages } from '@/mockData';
import EmptyState from '@/components/common/EmptyState';
import type { Message } from '@/types';

export default function UserMessages() {
  const [conversations, setConversations] = useState(mockConversations);
  const [activeId, setActiveId] = useState<number | null>(mockConversations[0]?.id ?? null);
  const [messages, setMessages] = useState<Record<number, Message[]>>(mockMessages);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');

  const filteredConversations = conversations.filter((c) =>
    c.specialistName.toLowerCase().includes(search.toLowerCase())
  );

  const activeMessages = activeId ? messages[activeId] || [] : [];

  const handleSend = () => {
    if (!input.trim() || !activeId) return;
    const newMsg = {
      id: Date.now(),
      conversationId: activeId,
      senderId: 1,
      senderName: 'You',
      content: input,
      sentAt: new Date().toISOString(),
      read: true,
    };
    setMessages({ ...messages, [activeId]: [...activeMessages, newMsg] });
    setConversations(conversations.map((c) =>
      c.id === activeId ? { ...c, lastMessage: input, lastMessageAt: new Date().toISOString() } : c
    ));
    setInput('');
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Messages</h1>
        <p className="mt-1 text-sm text-ink-500">Communicate with your wellness specialists.</p>
      </div>

      <div className="card p-0 overflow-hidden grid lg:grid-cols-3 h-[600px]">
        {/* Conversation List */}
        <div className="border-r border-ink-100 flex flex-col">
          <div className="p-3 border-b border-ink-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input pl-9 py-2 text-sm"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <p className="p-4 text-center text-sm text-ink-400">No conversations found</p>
            ) : (
              filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setActiveId(conv.id)}
                  className={`w-full flex items-center gap-3 p-3 border-b border-ink-50 hover:bg-ink-50 transition-colors text-left ${
                    activeId === conv.id ? 'bg-accent-50' : ''
                  }`}
                >
                  <div className="relative">
                    <img src={conv.specialistAvatar} alt={conv.specialistName} className="h-10 w-10 rounded-full object-cover" />
                    {conv.online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm text-ink-900 truncate">{conv.specialistName}</p>
                      <span className="text-xs text-ink-400">{new Date(conv.lastMessageAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-ink-500 truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unreadCount > 0 && (
                    <span className="h-5 w-5 rounded-full bg-accent-600 text-white text-xs flex items-center justify-center font-medium">{conv.unreadCount}</span>
                  )}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2 flex flex-col">
          {activeId ? (
            <>
              <div className="p-3 border-b border-ink-100 flex items-center gap-3">
                <img src={conversations.find((c) => c.id === activeId)?.specialistAvatar} alt="" className="h-8 w-8 rounded-full" />
                <div>
                  <p className="font-medium text-sm text-ink-900">{conversations.find((c) => c.id === activeId)?.specialistName}</p>
                  <p className="text-xs text-ink-400">{conversations.find((c) => c.id === activeId)?.online ? 'Online' : 'Offline'}</p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {activeMessages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.senderId === 1 ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${msg.senderId === 1 ? 'bg-accent-600 text-white' : 'bg-ink-100 text-ink-800'}`}>
                      <p className="text-sm">{msg.content}</p>
                      <p className={`text-xs mt-1 ${msg.senderId === 1 ? 'text-accent-100' : 'text-ink-400'}`}>
                        {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-ink-100 flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="input flex-1"
                />
                <button onClick={handleSend} className="btn-primary px-4">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </>
          ) : (
            <EmptyState title="Select a conversation" description="Choose a conversation to start messaging." />
          )}
        </div>
      </div>
    </div>
  );
}
