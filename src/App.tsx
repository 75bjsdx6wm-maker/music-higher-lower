import { useState, useEffect } from 'react';

const dailyData: Record<string, any[]> = {
  "2026-07-01": [
    { t: "Currents", a: "Tame Impala", i: "https://cdn.sonemic.net/i/600/w/ea06dc0cd47d5efbed799db833130eaf/14551636/tame-impala-currents-Cover-Art.png", s: 3.69, b: true },
    { t: "SOUR", a: "Olivia Rodrigo", i: "https://cdn.sonemic.net/i/600/w/2e3cbf2b570db861aef14d79c47260fd/8937386/olivia-rodrigo-sour-Cover-Art.jpg", s: 3.05, b: false },
    { t: "The Queen Is Dead", a: "The Smiths", i: "https://cdn.sonemic.net/i/600/w/1ad2a0a107ca70771091b6dca876f11b/12056415/the-smiths-the-queen-is-dead-Cover-Art.png", s: 4.10, b: true },
    { t: "(What's the Story) Morning Glory?", a: "Oasis", i: "https://cdn.sonemic.net/i/600/w/30538c4ec03fefd7e2d11e93d85b37a8/13246079/oasis-whats-the-story-morning-glory-Cover-Art.png", s: 3.74, b: true },
    { t: "Let It Be", a: "The Beatles", i: "https://cdn.sonemic.net/i/600/w/1cb7fcb307ffd2d2482aa2bd01ff7e54/3264656/the-beatles-let-it-be-Cover-Art.jpg", s: 3.58, b: true },
    { t: "The Fat of the Land", a: "The Prodigy", i: "https://cdn.sonemic.net/i/600/w/f6418af0401045970511ccc4eef6b62c/7694786/prodigy-the-fat-of-the-land-Cover-Art.jpg", s: 3.80, b: true },
    { t: "Hamilton", a: "Lin-Manuel Miranda", i: "https://cdn.sonemic.net/i/600/w/797fafaef62068e05892d8870fd9fa4c/10168132/lin-manuel-miranda-hamilton-Cover-Art.jpg", s: 2.92, b: false },
    { t: "DAMN", a: "Kendrick Lamar", i: "https://e.snmc.io/i/300/w/1ab83f6da9def0adcf3db3d4ba4aa6f0/8121897/Kendrick%20Lamar%20-%20Damn_%2C%20Cover%20art.webp", s: 3.67, b: true },
    { t: "Music of the Spheres", a: "Coldplay", i: "https://cdn.sonemic.net/i/600/w/e2a2120c0745e9f826c042b1c727ce37/13844454/coldplay-music-of-the-spheres-Cover-Art.jpg", s: 1.89, b: false },
    { t: "Pablo Honey", a: "Radiohead", i: "https://cdn.sonemic.net/i/600/w/dcad45f27bd983c2c52e685aea2b665f/2354834/radiohead-pablo-honey-Cover-Art.jpg", s: 2.72, b: false },
    { t: "Homogenic", a: "Bjork", i: "https://cdn.sonemic.net/i/75/w/0419eea5ad674bfcc413a5f756c3672c/8697079", s: 4.16, b: true }
  ],
  "2026-07-02": [
    { t: "Led Zeppelin", a: "Led Zeppelin", i: "https://cdn.sonemic.net/i/600/w/f54ae3eaca2f8414dfaaa0398a46e487/12175741/led-zeppelin-led-zeppelin-Cover-Art.jpg", s: 3.92, b: true },
    { t: "The Velvet Rope", a: "Janet Jackson", i: "https://cdn.sonemic.net/i/600/w/93918eb7b706d315464980b9cb67d504/8013977/janet-the-velvet-rope-Cover-Art.jpg", s: 4.06, b: true },
    { t: "÷ [Divide]", a: "Ed Sheeran", i: "https://cdn.sonemic.net/i/600/w/7de71023e2fadd6e57754f83aaef2155/6459746/ed-sheeran-divide-Cover-Art.jpg", s: 1.75, b: false },
    { t: "Gunfighter Ballads and Trail Songs", a: "Marty Robbins", i: "https://cdn.sonemic.net/i/600/w/c45ff68658868e41eb59ca8c2d10667a/4921077/marty-robbins-gunfighter-ballads-and-trail-songs-Cover-Art.jpg", s: 3.81, b: true },
    { t: "Flower Boy", a: "Tyler, The Creator", i: "https://cdn.sonemic.net/i/600/w/ca4e8d07f6c872b272769699e0313cd3/7125159/tyler-the-creator-flower-boy-Cover-Art.jpg", s: 3.90, b: true },
    { t: "Breathless", a: "Kenny G", i: "https://cdn.sonemic.net/i/600/w/e6a81e553c3d0b284a610ba4930eb37b/1226646/kenny-g-breathless-Cover-Art.jpg", s: 1.62, b: false },
    { t: "Interstellar", a: "Hans Zimmer", i: "https://cdn.sonemic.net/i/600/w/e4c8002bb32e484ad1db675e797b9cf6/5506140/hans-zimmer-interstellar-Cover-Art.jpg", s: 3.84, b: true },
    { t: "Demon Days", a: "Gorillaz", i: "https://cdn.sonemic.net/i/600/w/f3150a8912802f0a5ef7de975b08b3b9/13167053/gorillaz-demon-days-Cover-Art.jpg", s: 3.90, b: true },
    { t: "The Black Parade", a: "My Chemical Romance", i: "https://cdn.sonemic.net/i/600/w/a0fe47b49205eb7dd590fd5b1d01e4f2/5077469/my-chemical-romance-the-black-parade-Cover-Art.png", s: 3.88, b: true },
    { t: "Paranoid", a: "Black Sabbath", i: "https://cdn.sonemic.net/i/600/w/4faa6da86d46287052ff8873933f9931/12295447/black-sabbath-paranoid-Cover-Art.jpg", s: 4.24, b: true },
    { t: "Remain in Light", a: "Talking Heads", i: "https://cdn.sonemic.net/i/600/w/a76d8d436ab1f9c3a0478cf40e2cad83/5627825/talking-heads-remain-in-light-Cover-Art.jpg", s: 4.26, b: true }
  ]
};

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lock, setLock] = useState(false);
  const [gameState, setGameState] = useState('loading');
  const [s1, setS1] = useState('0.00');
  const [s2, setS2] = useState('0.00');
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [circText, setCircText] = useState('OR');
  const [circClass, setCircClass] = useState('');
  const [todayData, setTodayData] = useState<any[]>([]);

  const getTodayStr = () => {
    const d = new Date();
    return new Date(d.getTime() - (d.getTimezoneOffset() * 60000)).toISOString().split('T')[0];
  };

  useEffect(() => {
    const today = getTodayStr();
    const dataForToday = dailyData[today];
    
    if (!dataForToday || dataForToday.length === 0) {
      setGameState('no_data');
      setMounted(true);
      return;
    }

    setTodayData(dataForToday);
    
    const lastPlayed = localStorage.getItem('moreless_date');
    
    if (lastPlayed === today) {
      setGameState('played_today');
      setStreak(Number(localStorage.getItem('moreless_score') || 0));
    } else {
      setGameState('playing');
    }
    
    setMounted(true);
  }, []);

  useEffect(() => {
    if (gameState !== 'playing' || todayData.length === 0) return;
    setCircText('OR');
    setCircClass('');
    setShow2(false);
    setS2('0.00');
    setLock(false);

    if (idx === 0) {
      setShow1(false);
      setS1('0.00');
    } else {
      setShow1(true);
      setS1(todayData[idx].s.toFixed(2));
    }
  }, [idx, gameState, todayData]);

  const saveResult = (status: string, finalStreak: number) => {
    const today = getTodayStr();
    localStorage.setItem('moreless_date', today);
    localStorage.setItem('moreless_status', status);
    localStorage.setItem('moreless_score', finalStreak.toString());
  };

  const tick = (target: number, setter: (val: string) => void) => {
    return new Promise<void>((resolve) => {
      const duration = 3500;
      const start = Date.now();
      
      const timer = setInterval(() => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        
        if (progress >= 1) {
          setter(target.toFixed(2));
          clearInterval(timer);
          resolve();
        } else {
          setter((target * ease).toFixed(2));
        }
      }, 20);
    });
  };

  const play = async (side: 'left' | 'right') => {
    if (lock) return;
    setLock(true);

    const d1 = todayData[idx];
    const d2 = todayData[idx + 1];

    let correct = false;
    if (side === 'left' && d1.s >= d2.s) correct = true;
    if (side === 'right' && d2.s >= d1.s) correct = true;

    if (idx === 0) {
      if (side === 'left') {
        setShow1(true);
        await tick(d1.s, setS1);
        setShow2(true);
        await tick(d2.s, setS2);
      } else {
        setShow2(true);
        await tick(d2.s, setS2);
        setShow1(true);
        await tick(d1.s, setS1);
      }
    } else {
      setShow2(true);
      await tick(d2.s, setS2);
    }

    const newScore = correct ? streak + 1 : streak;
    if (correct) {
      setCircText('✓');
      setCircClass('done');
      setStreak(newScore);
    } else {
      setCircText('X');
      setCircClass('wrong');
    }

    setTimeout(() => {
      if (idx < todayData.length - 2) {
        setIdx(i => i + 1);
      } else {
        saveResult('finished', newScore);
        setGameState('finished');
      }
    }, 2000);
  };

  const handleShare = () => {
    const textToShare = `More/less - ${getTodayStr()}\nScore: ${streak}/10`;
    navigator.clipboard.writeText(textToShare).then(() => {
      alert("Results copied to clipboard!");
    });
  };

  if (!mounted || gameState === 'loading') return null;

  if (gameState === 'no_data') {
    return (
      <div className="wrapper-large">
        <div className="app-container">
          <h1 className="end-msg">no game available for today!</h1>
        </div>
      </div>
    );
  }
  
  if (gameState === 'finished' || gameState === 'played_today') {
    return (
      <div className="wrapper-large">
        <div className="app-container">
          <div style={{
            background: 'var(--bg-secondary, #222)', 
            padding: '2rem', 
            borderRadius: '12px', 
            textAlign: 'center', 
            maxWidth: '400px',
            margin: '0 auto',
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
          }}>
            <h1 style={{ marginBottom: '10px' }}>Game Finished!</h1>
            <p style={{ fontSize: '1.4rem', margin: '20px 0' }}>Your score: <strong>{streak}</strong> / 10</p>
            <button 
              onClick={handleShare}
              style={{
                background: '#fff',
                color: '#000',
                border: 'none',
                padding: '12px 24px',
                fontSize: '1rem',
                fontWeight: 'bold',
                borderRadius: '8px',
                cursor: 'pointer',
                marginBottom: '15px'
              }}
            >
              Share Results
            </button>
            <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>Come back tomorrow for new albums!</p>
          </div>
        </div>
      </div>
    );
  }

  const d1 = todayData[idx];
  const d2 = todayData[idx + 1];

  return (
    <div className="wrapper-large">
      <div className="app-container">
        <h1 className="header">More/less</h1>
        <p className="streak">score: <strong>{streak}</strong> / 10</p>
        
        <div className="game">
          <div className="card" onClick={() => play('left')}>
            <div className="card-header">
              <h2 className="album-title">{d1.t}</h2>
              <div className="album-artist">By <span>{d1.a}</span></div>
            </div>
            <img className="album-image" src={d1.i} alt={d1.t} />
            <div className="card-footer">
              <div className="rating-row">
                <span className="rating-label">RYM Rating</span>
                <span className={`rating-value ${show1 ? 'show' : ''}`}>
                  <span className={`score ${show1 && d1.b ? 'rym-bold' : ''}`}>{s1}</span>
                  <span className="rating-max"> / 5.0</span>
                </span>
              </div>
            </div>
          </div>

          <div className={`circle ${circClass}`}>{circText}</div>

          <div className="card" onClick={() => play('right')}>
            <div className="card-header">
              <h2 className="album-title">{d2.t}</h2>
              <div className="album-artist">By <span>{d2.a}</span></div>
            </div>
            <img className="album-image" src={d2.i} alt={d2.t} />
            <div className="card-footer">
              <div className="rating-row">
                <span className="rating-label">RYM Rating</span>
                <span className={`rating-value ${show2 ? 'show' : ''}`}>
                  <span className={`score ${show2 && d2.b ? 'rym-bold' : ''}`}>{s2}</span>
                  <span className="rating-max"> / 5.0</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
