import { useEffect, useRef, useState } from 'react'
import './App.css'

const quickQuestions = [
  'کمک در خرید کامپیوتر',
  'رفع مشکل اینترنت',
  'نصب نرم‌افزار',
]

const initialMessages = [
  {
    id: 1,
    role: 'assistant',
    text: 'سلام! من دستیار هوشمند موسسه نگاه نو هستم. چطور می‌توانم کمکتان کنم؟',
  },
]

function getReply(message) {
  const text = message.toLowerCase()
  if (text.includes('سلام') || text.includes('درود')) {
    return 'درود! خوش آمدید. برای شروع، مشکلی که دارید یا خدمتی که می‌خواهید را بیان کنید.'
  }
  if (text.includes('اینترنت') || text.includes('شبکه') || text.includes('وای‌فای')) {
    return 'برای رفع مشکل اینترنت، ابتدا مودم و دستگاه را یک‌بار خاموش و روشن کنید؛ سپس کابل‌ها و وضعیت چراغ‌های مودم را بررسی کنید. اگر مشکل ادامه داشت، نام شرکت اینترنت، مدل مودم و متنی که خطا می‌گیرد را بفرستید تا راهنمایی دقیق‌تر بدهیم.'
  }
  if (text.includes('کامپیوتر') || text.includes('لپ‌تاپ') || text.includes('خرید')) {
    return 'خوشحال می‌شوم در انتخاب کمک کنم. لطفاً بگویید کار اصلی شما چیست؟ برای مثال ترید، طراحی، برنامه‌نویسی، بازی یا استفاده عمومی؟ بودجه تقریبی را هم بفرمایید.'
  }
  if (text.includes('نصب') || text.includes('نرم‌افزار') || text.includes('برنامه')) {
    return 'برای نصب نرم‌افزار، نام برنامه و نوع سیستم‌عاملتان—ویندوز، مک یا لینوکس—را بگویید. می‌توانم مراحل نصب و راه‌حل مشکلات رایج را به صورت گام‌به‌گام توضیح دهم.'
  }
  if (text.includes('قیمت') || text.includes('هزینه')) {
    return 'برای اعلام قیمت دقیق، لطفاً نام خدمت یا محصول موردنظر، مدل دستگاه یا نیازتان را بنویسید تا مشخصات آن را بررسی کنیم.'
  }
  return 'متوجه درخواست شما شدم. برای پاسخ دقیق‌تر، لطفاً کمی بیشتر توضیح دهید؛ مثلاً مدل دستگاه، نام نرم‌افزار یا زمان بروز مشکل را بفرمایید.'
}

function App() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = (text = input) => {
    const cleanText = text.trim()
    if (!cleanText || isTyping) return

    setMessages((current) => [
      ...current,
      { id: Date.now(), role: 'user', text: cleanText },
    ])
    setInput('')
    setIsTyping(true)

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: Date.now() + 1, role: 'assistant', text: getReply(cleanText) },
      ])
      setIsTyping(false)
    }, 650)
  }

  return (
    <main className="app-shell" dir="rtl">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40">
              <path d="M20 4c8.8 0 16 7.2 16 16s-7.2 16-16 16S4 28.8 4 20 11.2 4 20 4Z" fill="currentColor" opacity=".16" />
              <path d="M12 15.5h16M12 20h16M12 24.5h16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="20" cy="20" r="3" fill="currentColor" />
            </svg>
          </div>
          <div>
            <strong>نگاه نو</strong>
            <span>دستیار هوشمند</span>
          </div>
        </div>

        <button className="new-chat" onClick={() => setMessages(initialMessages)}>
          <span>گفتگوی جدید</span>
          <span className="new-chat-plus">＋</span>
        </button>

        <nav className="chat-history" aria-label="گفتگوهای اخیر">
          <p>گفتگوهای اخیر</p>
          <button className="history-item active">
            <span className="history-dot" />
            <span>کمک و راهنمایی رایانه</span>
          </button>
        </nav>

        <div className="profile">
          <div className="avatar">ن</div>
          <div className="profile-copy">
            <strong>کاربر مهمان</strong>
            <span>حساب رایگان</span>
          </div>
          <button aria-label="گزینه‌های بیشتر">⋮</button>
        </div>
      </aside>

      <section className="chat-panel">
        <header className="chat-header">
          <div className="header-copy">
            <strong>دستیار موسسه خدمات کامپیوتری نگاه نو</strong>
            <span><i /> آنلاین و آماده پاسخگویی</span>
          </div>
          <button className="header-menu" aria-label="منوی گفتگو">⋮</button>
        </header>

        <div className="messages">
          <div className="messages-inner">
            {messages.map((message) => (
              <div key={message.id} className={`message-row ${message.role}`}>
                {message.role === 'assistant' && (
                  <div className="bot-avatar" aria-hidden="true">
                    <svg viewBox="0 0 40 40">
                      <circle cx="20" cy="20" r="15" fill="currentColor" opacity=".16" />
                      <path d="M12 16h16v10H12z" fill="none" stroke="currentColor" strokeWidth="2" rx="3" />
                      <circle cx="16.5" cy="21" r="1.2" fill="currentColor" />
                      <circle cx="23.5" cy="21" r="1.2" fill="currentColor" />
                      <path d="M17 24h6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                )}
                <div className="bubble">{message.text}</div>
              </div>
            ))}
            {isTyping && (
              <div className="message-row assistant">
                <div className="bot-avatar" aria-hidden="true">•••</div>
                <div className="bubble typing"><i /><i /><i /></div>
              </div>
            )}
            {messages.length === 1 && (
              <div className="quick-questions">
                {quickQuestions.map((question) => (
                  <button key={question} onClick={() => sendMessage(question)}>
                    {question}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>
        </div>

        <footer className="composer-wrap">
          <form
            className="composer"
            onSubmit={(event) => {
              event.preventDefault()
              sendMessage()
            }}
          >
            <button type="button" className="attach" aria-label="پیوست فایل">＋</button>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="پیام خود را بنویسید..."
              aria-label="پیام"
            />
            <button type="submit" className="send" aria-label="ارسال پیام" disabled={!input.trim()}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m20 4-8 16-2.2-6.8L4 9l16-5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="m9.8 13.2 4.1-4.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </form>
          <p>دستیار نگاه نو ممکن است اشتباه کند؛ در مسائل مهم بررسی کنید.</p>
        </footer>
      </section>
    </main>
  )
}

export default App
