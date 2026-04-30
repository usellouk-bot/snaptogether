import React, { useState } from 'react';
import './style.css';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [eventName, setEventName] = useState('');

  return (
    <div className="app" dir="rtl">
      {screen === 'home' && <HomeScreen onNavigate={setScreen} />}
      {screen === 'create' && (
        <CreateScreen
          onNavigate={setScreen}
          eventName={eventName}
          setEventName={setEventName}
        />
      )}
      {screen === 'payment' && (
        <PaymentScreen onNavigate={setScreen} eventName={eventName} />
      )}
      {screen === 'share' && (
        <ShareScreen onNavigate={setScreen} eventName={eventName} />
      )}
      {screen === 'gallery' && (
        <GalleryScreen onNavigate={setScreen} eventName={eventName} />
      )}
      {screen === 'guest' && <GuestScreen onNavigate={setScreen} />}
    </div>
  );
}

function HomeScreen({ onNavigate }: any) {
  return (
    <div className="screen">
      <div className="logo-area">
        <div className="logo">
          Snap<span className="logo-green">Together</span>
        </div>
        <div className="logo-sub">צילום שיתופי לכל אירוע</div>
      </div>
      <div className="mosaic">
        {['🥂', '💍', '💐', '🌹', '💃', '🎶'].map((e, i) => (
          <div key={i} className="mc">
            {e}
          </div>
        ))}
      </div>
      <button className="cta-btn" onClick={() => onNavigate('create')}>
        + צור אירוע חדש
      </button>
      <button className="ghost-btn" onClick={() => onNavigate('guest')}>
        כניסה לאירוע בברקוד / קישור
      </button>
      <div className="stats-row">
        <div className="stat">
          <div className="stat-n">∞</div>
          <div className="stat-l">תמונות</div>
        </div>
        <div className="stat">
          <div className="stat-n">AI</div>
          <div className="stat-l">עריכה</div>
        </div>
        <div className="stat">
          <div className="stat-n">24h</div>
          <div className="stat-l">גישה</div>
        </div>
      </div>
    </div>
  );
}

function CreateScreen({ onNavigate, eventName, setEventName }: any) {
  const [date, setDate] = useState('');
  const [type, setType] = useState('חתונה');
  const [duration, setDuration] = useState('6 שעות');
  return (
    <div className="screen">
      <div className="topbar">
        <button className="back-btn" onClick={() => onNavigate('home')}>
          ←
        </button>
        <div className="topbar-title">אירוע חדש</div>
      </div>
      <div className="form-wrap">
        <div className="card">
          <div className="card-title">פרטי האירוע</div>
          <div className="field">
            <label>שם האירוע</label>
            <input
              value={eventName}
              onChange={(e: any) => setEventName(e.target.value)}
              placeholder="לדוגמה: חתונת דני ומאיה"
            />
          </div>
          <div className="field">
            <label>תאריך</label>
            <input
              type="date"
              value={date}
              onChange={(e: any) => setDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label>סוג האירוע</label>
            <select value={type} onChange={(e: any) => setType(e.target.value)}>
              <option>חתונה</option>
              <option>בר / בת מצווה</option>
              <option>יומולדת</option>
              <option>כנס</option>
              <option>אחר</option>
            </select>
          </div>
        </div>
        <div className="card">
          <div className="card-title">משך גישה לאורחים</div>
          <div className="dur-grid">
            {['4 שעות', '6 שעות', '8 שעות', 'בהתאמה'].map((d) => (
              <button
                key={d}
                className={`dur-btn ${duration === d ? 'active' : ''}`}
                onClick={() => setDuration(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
        <button
          className="cta-btn"
          onClick={() =>
            eventName ? onNavigate('payment') : alert('נא למלא שם אירוע')
          }
        >
          המשך לתשלום ←
        </button>
      </div>
    </div>
  );
}

function PaymentScreen({ onNavigate, eventName }: any) {
  const [method, setMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const pay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 2000);
  };
  if (done)
    return (
      <div className="screen center-screen">
        <div className="success-icon">✓</div>
        <div className="success-title">התשלום התקבל!</div>
        <div className="success-sub">
          האירוע נוצר בהצלחה. הברקוד מוכן לשיתוף.
        </div>
        <button className="cta-btn" onClick={() => onNavigate('share')}>
          עבור לשיתוף ←
        </button>
      </div>
    );
  return (
    <div className="screen">
      <div className="topbar">
        <button className="back-btn" onClick={() => onNavigate('create')}>
          ←
        </button>
        <div className="topbar-title">תשלום</div>
      </div>
      <div className="form-wrap">
        <div className="card">
          <div className="card-title">סיכום</div>
          <div className="summary-row">
            <span>{eventName}</span>
            <span>₪2,500</span>
          </div>
          <div className="summary-row green">
            <span>הנחת השקה</span>
            <span>−₪500</span>
          </div>
          <div className="summary-row bold">
            <span>סה"כ</span>
            <span>₪2,000</span>
          </div>
        </div>
        <div className="card">
          <div className="card-title">אמצעי תשלום</div>
          <div className="method-grid">
            {[
              { id: 'card', icon: '💳', name: 'אשראי' },
              { id: 'bit', icon: '📱', name: 'Bit' },
              { id: 'paybox', icon: '💸', name: 'PayBox' },
              { id: 'transfer', icon: '🏦', name: 'העברה' },
            ].map((m) => (
              <button
                key={m.id}
                className={`method-btn ${method === m.id ? 'active' : ''}`}
                onClick={() => setMethod(m.id)}
              >
                <div>{m.icon}</div>
                <div>{m.name}</div>
              </button>
            ))}
          </div>
          {method === 'card' && (
            <div>
              <div className="field">
                <label>מספר כרטיס</label>
                <input placeholder="0000 0000 0000 0000" />
              </div>
              <div className="row2">
                <div className="field">
                  <label>תוקף</label>
                  <input placeholder="MM/YY" />
                </div>
                <div className="field">
                  <label>CVV</label>
                  <input placeholder="123" />
                </div>
              </div>
            </div>
          )}
          {method === 'bit' && (
            <div className="alt-pay">
              שלח ₪2,000 ל-050-0000000 עם הערה: {eventName}
            </div>
          )}
          {method === 'paybox' && (
            <div className="alt-pay">שלח ₪2,000 דרך PayBox ל-050-0000000</div>
          )}
          {method === 'transfer' && (
            <div className="alt-pay">
              העברה בנקאית · בנק הפועלים · חשבון 123456 · לפקודת SnapTogether
            </div>
          )}
        </div>
        <button className="cta-btn" onClick={pay} disabled={loading}>
          {loading ? 'מעבד תשלום...' : 'שלם ₪2,000 ←'}
        </button>
      </div>
    </div>
  );
}

function ShareScreen({ onNavigate, eventName }: any) {
  const [copied, setCopied] = useState(false);
  const link = 'snaptogether.app/e/ST2025';
  const copy = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="screen">
      <div className="topbar">
        <button className="back-btn" onClick={() => onNavigate('home')}>
          ←
        </button>
        <div className="topbar-title">שיתוף האירוע</div>
      </div>
      <div className="form-wrap">
        <div className="card">
          <div className="event-name-big">{eventName}</div>
          <div className="timer-bar">
            <span>גישת אורחים פעילה עוד</span>
            <span className="timer-val">05:59:00</span>
          </div>
        </div>
        <div className="card">
          <div className="card-title">ברקוד לסריקה</div>
          <div className="qr-box">
            <div className="qr-placeholder">
              <div className="qr-text">QR</div>
            </div>
            <div className="qr-sub">אורחים סורקים בכניסה לאולם</div>
          </div>
        </div>
        <div className="card">
          <div className="card-title">קישור ישיר</div>
          <div className="link-row">
            <input className="link-input" value={link} readOnly />
            <button
              className={`copy-btn ${copied ? 'copied' : ''}`}
              onClick={copy}
            >
              {copied ? 'הועתק!' : 'העתק'}
            </button>
          </div>
          <div className="share-grid">
            <button className="share-btn whatsapp">WhatsApp</button>
            <button className="share-btn">SMS</button>
            <button className="share-btn">אימייל</button>
          </div>
        </div>
        <button className="cta-btn" onClick={() => onNavigate('gallery')}>
          עבור לגלריה ←
        </button>
      </div>
    </div>
  );
}

function GalleryScreen({ onNavigate, eventName }: any) {
  const emojis = [
    '💐',
    '🥂',
    '💍',
    '🎶',
    '💃',
    '🌹',
    '✨',
    '🎊',
    '🌟',
    '💕',
    '🎉',
    '📸',
  ];
  const colors = ['#0a1a10', '#0f2212', '#081510', '#0c1e12', '#0a1810'];
  return (
    <div className="screen">
      <div className="topbar">
        <button className="back-btn" onClick={() => onNavigate('home')}>
          ←
        </button>
        <div className="topbar-title">גלריה</div>
      </div>
      <div className="form-wrap">
        <div className="card">
          <div className="event-name-big">{eventName}</div>
          <div className="stats-row">
            <div className="stat">
              <div className="stat-n">143</div>
              <div className="stat-l">תמונות</div>
            </div>
            <div className="stat">
              <div className="stat-n">17</div>
              <div className="stat-l">סרטונים</div>
            </div>
            <div className="stat">
              <div className="stat-n">34</div>
              <div className="stat-l">אורחים</div>
            </div>
          </div>
        </div>
        <div className="gallery-grid">
          {emojis.map((e, i) => (
            <div
              key={i}
              className="g-cell"
              style={{ background: colors[i % colors.length] }}
            >
              {e}
              <div className="g-time">19:{String(i * 3).padStart(2, '0')}</div>
            </div>
          ))}
        </div>
        <div className="row2">
          <button className="ghost-btn" style={{ flex: 1 }}>
            צור אלבום
          </button>
          <button className="ghost-btn" style={{ flex: 1 }}>
            צור קליפ AI
          </button>
        </div>
        <button className="cta-btn">הורד הכל</button>
      </div>
    </div>
  );
}

function GuestScreen({ onNavigate }: any) {
  const [entered, setEntered] = useState(false);
  const [code, setCode] = useState('');
  const [photos, setPhotos] = useState(0);
  const emojis = ['🌸', '🥂', '💍', '🎶', '💃', '🌹', '✨', '🎊', '🌟', '💕'];
  const colors = ['#0a1a10', '#0f2212', '#081510', '#0c1e12', '#0a1810'];
  if (!entered)
    return (
      <div className="screen center-screen">
        <div className="logo">
          Snap<span className="logo-green">Together</span>
        </div>
        <div className="card" style={{ width: '100%', maxWidth: 340 }}>
          <div className="card-title">הצטרף לאירוע</div>
          <div className="qr-scan-box">
            <div className="scan-line"></div>
            <div style={{ fontSize: 32, opacity: 0.4 }}>📷</div>
            <div style={{ fontSize: 11, color: '#3d7a5a' }}>
              מכוון למצלמה...
            </div>
          </div>
          <div className="divider">
            <div className="div-line"></div>
            <span>או הכנס קוד</span>
            <div className="div-line"></div>
          </div>
          <input
            className="code-input"
            value={code}
            onChange={(e: any) => setCode(e.target.value)}
            placeholder="ST2025"
          />
          <button className="cta-btn" onClick={() => setEntered(true)}>
            כניסה לאירוע ←
          </button>
        </div>
      </div>
    );
  return (
    <div className="screen camera-screen">
      <div className="cam-bar">
        <span className="cam-nm">חתונת דני ומאיה</span>
        <span className="cam-timer">05:41:03</span>
      </div>
      <div className="viewfinder">
        <div className="vf-subject">{emojis[photos % emojis.length]}</div>
        <div className="vc tl"></div>
        <div className="vc tr"></div>
        <div className="vc bl"></div>
        <div className="vc br"></div>
      </div>
      <div className="cam-mode-bar">
        <span>וידאו</span>
        <span className="active-mode">תמונה</span>
        <span>פנורמי</span>
      </div>
      <div className="cam-strip">
        {Array.from({ length: Math.min(photos, 5) }).map((_, i) => (
          <div
            key={i}
            className="cs-thumb"
            style={{ background: colors[i % colors.length] }}
          >
            {emojis[(photos - 1 - i) % emojis.length]}
          </div>
        ))}
      </div>
      <div className="cam-ctrl">
        <div className="c-last">
          {photos > 0 ? emojis[(photos - 1) % emojis.length] : '🖼️'}
        </div>
        <div className="c-shutter" onClick={() => setPhotos((p) => p + 1)}>
          <div className="c-shutter-core"></div>
        </div>
        <div className="c-flip">⟳</div>
      </div>
      <div className="cam-up">
        הועלו <span className="green-txt">{photos}</span> תמונות לאירוע
      </div>
      <button className="ghost-btn" onClick={() => onNavigate('home')}>
        סיום וצפייה
      </button>
    </div>
  );
}
