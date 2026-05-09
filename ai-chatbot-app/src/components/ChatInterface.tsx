import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Plus,
  MessageSquare,
  Trash2,
  LogOut,
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import { conversationService, messageService, authService } from '../lib/database';
import { aiService } from '../lib/ai';
import { SabAILogo } from './ui/logo';
import './ChatInterface.css';

export default function ChatInterface({ user, onSignOut }: { user: any, onSignOut: () => void }) {
  const [conversations, setConversations] = useState<any[]>([]);
  const [currentConversation, setCurrentConversation] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load conversations on mount
  useEffect(() => {
    loadConversations();
  }, []);

  // Load messages when conversation changes
  useEffect(() => {
    if (currentConversation) {
      loadMessages(currentConversation.id);
    }
  }, [currentConversation]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadConversations = async () => {
    try {
      const data = await conversationService.getAll();
      setConversations(data);
      if (data.length > 0 && !currentConversation) {
        setCurrentConversation(data[0]);
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
  };

  const loadMessages = async (conversationId: string) => {
    try {
      const data = await messageService.getByConversation(conversationId);
      setMessages(data);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const createNewConversation = async () => {
    try {
      const title = `Chat ${new Date().toLocaleDateString()}`;
      const newConv = await conversationService.create(title);
      setConversations([newConv, ...conversations]);
      setCurrentConversation(newConv);
      setMessages([]);
    } catch (error) {
      console.error('Error creating conversation:', error);
    }
  };

  const deleteConversation = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Delete this conversation?')) return;

    try {
      await conversationService.delete(id);
      const updated = conversations.filter(c => c.id !== id);
      setConversations(updated);

      if (currentConversation?.id === id) {
        setCurrentConversation(updated[0] || null);
        setMessages([]);
      }
    } catch (error) {
      console.error('Error deleting conversation:', error);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !currentConversation || loading) return;

    const userMessage = input.trim();
    setInput('');
    setLoading(true);

    try {
      // Save user message
      const userMsg = await messageService.create(
        currentConversation.id,
        'user',
        userMessage
      );
      setMessages(prev => [...prev, userMsg]);

      // Generate AI response
      const aiResponse = await aiService.generateResponse(userMessage);

      // Save AI message
      const aiMsg = await messageService.create(
        currentConversation.id,
        'assistant',
        aiResponse
      );
      setMessages(prev => [...prev, aiMsg]);

      // Reload conversations to update timestamps
      loadConversations();
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await authService.signOut();
      onSignOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="chat-container">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <SabAILogo size={24} />
            <span className="gradient-text">SAB AI</span>
          </div>
          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <button className="new-chat-btn" onClick={createNewConversation}>
          <Plus size={20} />
          New Chat
        </button>

        <div className="conversations-list">
          {conversations.map(conv => (
            <div
              key={conv.id}
              className={`conversation-item ${currentConversation?.id === conv.id ? 'active' : ''
                }`}
              onClick={() => setCurrentConversation(conv)}
            >
              <MessageSquare size={18} />
              <span className="conversation-title">{conv.title}</span>
              <button
                className="delete-btn"
                onClick={(e) => deleteConversation(conv.id, e)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="user-info mono">
            {user?.email}
          </div>
          <button className="sign-out-btn" onClick={handleSignOut}>
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="chat-main">
        <header className="chat-header">
          <button
            className="menu-btn"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
          <h2 className="mono">
            {currentConversation?.title || 'Select a conversation'}
          </h2>
        </header>

        <div className="messages-container">
          {messages.length === 0 && currentConversation && (
            <div className="empty-state">
              <SabAILogo size={48} className="empty-icon" />
              <h3>Start a conversation</h3>
              <p>Ask me anything and I'll help you out!</p>
            </div>
          )}

          {messages.map(msg => (
            <div
              key={msg.id}
              className={`message ${msg.role}`}
              style={{ animationDelay: '0.1s' }}
            >
              <div className="message-avatar">
                {msg.role === 'assistant' ? (
                  <SabAILogo size={18} />
                ) : (
                  <div className="user-avatar">
                    {user?.email?.[0]?.toUpperCase()}
                  </div>
                )}
              </div>
              <div className="message-content">
                <div className="message-role">
                  {msg.role === 'assistant' ? 'AI' : 'You'}
                </div>
                <div className="message-text">{msg.content}</div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="message assistant">
              <div className="message-avatar">
                <SabAILogo size={18} />
              </div>
              <div className="message-content">
                <div className="message-role">AI</div>
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form className="input-area" onSubmit={sendMessage}>
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={!currentConversation || loading}
          />
          <button
            type="submit"
            disabled={!input.trim() || !currentConversation || loading}
          >
            <Send size={20} />
          </button>
        </form>
      </main>
    </div>
  );
}
