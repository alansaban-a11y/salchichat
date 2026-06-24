import { useState, useRef, useEffect } from 'react'
import { Send } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'
import { BackButton } from './BackButton'
import { Button } from './Button'
import type { User, Message } from '../types'
import { CURRENT_USER_ID } from '../data/mockData'

interface ChatWindowProps {
  user: User
  messages: Message[]
  onBack: () => void
  onSend: (text: string) => void
  onViewProfile: () => void
}

export function ChatWindow({ user, messages, onBack, onSend, onViewProfile }: ChatWindowProps) {
  const { t } = useI18n()
  const [text, setText] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!text.trim()) return
    onSend(text.trim())
    setText('')
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-app">
      <header className="flex items-center gap-3 px-5 py-3.5 border-b border-border/70 bg-surface/80 glass-surface">
        <BackButton onClick={onBack} />
        <button type="button" onClick={onViewProfile} className="flex items-center gap-3 flex-1 min-w-0 rounded-2xl px-2 py-1.5 hover:bg-primary-light/40 transition-colors">
          <div className="salchi-ring-subtle">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl bg-surface">
              {user.avatar}
            </div>
          </div>
          <div className="text-left">
            <p className="font-semibold text-ink text-sm">{user.name} {user.countryFlag}</p>
            <p className="text-xs text-primary">{user.online ? t.status.activeNow : user.lastSeen ?? t.status.offline}</p>
          </div>
        </button>
      </header>

      <div className="flex-1 app-scroll px-5 py-5 space-y-3 bg-app">
        {messages.map(msg => {
          const mine = msg.senderId === CURRENT_USER_ID
          return (
            <div key={msg.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-[15px] leading-relaxed ${
                mine
                  ? 'bg-primary text-white rounded-tr-md shadow-[0_2px_12px_rgba(155,107,61,0.25)]'
                  : 'bg-surface text-ink border border-border/70 rounded-tl-md card-shadow'
              }`}>
                <p>{msg.text}</p>
                <p className={`text-[10px] mt-1 text-right ${mine ? 'text-white/70' : 'text-muted'}`}>
                  {msg.timestamp}{mine && (msg.read ? ' ✓✓' : ' ✓')}
                </p>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2.5 px-5 py-3.5 border-t border-border/70 bg-surface/80 glass-surface">
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder={t.chats.writeMessage}
          className="flex-1 px-4 py-3 bg-surface border border-border/70 rounded-2xl text-ink text-sm placeholder:text-muted/70 outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/30 font-medium shadow-sm"
        />
        <Button size="icon" onClick={handleSend} disabled={!text.trim()} aria-label={t.chats.send}>
          <Send size={18} />
        </Button>
      </div>
    </div>
  )
}