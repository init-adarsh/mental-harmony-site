import { useState, useEffect } from 'react';
import { Heart, Sparkles, Mail, X } from 'lucide-react';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  useEffect(() => {
    const hearts = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5
    }));
    setFloatingHearts(hearts);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => setIsVisible(true), 200);
  };

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => setIsOpen(false), 300);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-float-up opacity-20"
            style={{
              left: `${heart.x}%`,
              animationDelay: `${heart.delay}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          >
            <Heart className="text-pink-300" size={20} fill="currentColor" />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48ZmlsdGVyIGlkPSJibHVyIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSI0MCIvPjwvZmlsdGVyPjwvZGVmcz48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSI0MCIgZmlsbD0iI2ZmYjZkOSIgb3BhY2l0eT0iMC4zIiBmaWx0ZXI9InVybCgjYmx1cikiLz48Y2lyY2xlIGN4PSIxNzAiIGN5PSIxMDAiIHI9IjUwIiBmaWxsPSIjZTliZGZmIiBvcGFjaXR5PSIwLjIiIGZpbHRlcj0idXJsKCNibHVyKSIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9IjE3MCIgcj0iNDUiIGZpbGw9IiNmZmNjZTMiIG9wYWNpdHk9IjAuMjUiIGZpbHRlcj0idXJsKCNibHVyKSIvPjwvc3ZnPg==')] opacity-40"></div>

      {!isOpen && (
        <div className="relative flex flex-col items-center gap-8 animate-fade-in">
          {/* <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl text-rose-800" style={{ fontFamily: "'Dancing Script', cursive" }}>
              You've Got a Letter...
            </h2>
            <p className="text-lg text-pink-600" style={{ fontFamily: "'Crimson Text', serif" }}>
              Something special is waiting for you
            </p>
          </div> */}

          <button
            onClick={handleOpen}
            className="group relative px-12 py-6 bg-gradient-to-br from-pink-400 via-rose-400 to-pink-500 rounded-full shadow-2xl hover:shadow-pink-300/60 transform hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 animate-pulse-slow bg-pink-300/30 rounded-full"></div>

            <div className="relative flex items-center gap-3">
              <Mail className="text-white group-hover:animate-bounce" size={28} />
              <span className="text-2xl font-semibold text-white" style={{ fontFamily: "'Dancing Script', cursive" }}>
                Open Me
              </span>
              <Heart className="text-white group-hover:animate-bounce" size={24} fill="currentColor" style={{ animationDelay: '0.1s' }} />
            </div>
          </button>

          <div className="flex gap-2 animate-float">
            <Sparkles className="text-pink-400" size={20} />
            <Sparkles className="text-rose-400" size={16} style={{ animationDelay: '0.3s' }} />
            <Sparkles className="text-pink-300" size={18} style={{ animationDelay: '0.6s' }} />
          </div>
        </div>
      )}

      {isOpen && (
        <div
          className={`relative max-w-2xl w-full transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
            }`}
        >
          <button
            onClick={handleClose}
            className="absolute -top-4 -right-4 z-50 w-12 h-12 bg-rose-500 hover:bg-rose-600 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
          >
            <X className="text-white group-hover:rotate-90 transition-transform duration-300" size={24} />
          </button>

          {/* Corner Images with handcrafted scrapbook feel */}
          <div className="corner-image top-left">
            <img
              src="/Screenshot 2025-10-30 184158.png"
              alt="Sorry decoration"
              className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg opacity-95 shadow-xl"
              style={{ transform: 'rotate(-8deg)' }}
            />
          </div>

          <div className="corner-image top-right">
            <img
              src="/Screenshot 2025-10-30 184333.png"
              alt="Sorry decoration"
              className="w-28 h-28 md:w-36 md:h-36 object-cover rounded-lg opacity-95 shadow-xl"
              style={{ transform: 'rotate(12deg)' }}
            />
          </div>

          <div className="corner-image bottom-left">
            <img
              src="/Screenshot 2025-10-30 184526.png"
              alt="Sorry decoration"
              className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg opacity-95 shadow-xl"
              style={{ transform: 'rotate(5deg)' }}
            />
          </div>

          <div className="corner-image bottom-right">
            <img
              src="/Screenshot 2025-10-30 185443.png"
              alt="Sorry decoration"
              className="w-28 h-28 md:w-36 md:h-36 object-cover rounded-lg opacity-95 shadow-xl"
              style={{ transform: 'rotate(-15deg)' }}
            />
          </div>

          <div className="relative">
            <div className="absolute -top-4 -left-2 w-32 h-8 bg-gradient-to-r from-pink-200/60 to-rose-200/60 rotate-[-2deg] backdrop-blur-sm border-t-2 border-pink-300/30 rounded-sm shadow-sm"></div>

            <div className="absolute -top-8 right-12 animate-bounce-slow">
              <div className="w-12 h-16 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-200 to-purple-300 rounded-full blur-sm opacity-60"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-purple-300 to-purple-400 rounded-t-full"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-green-600"></div>
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-purple-200 rounded-full opacity-80"></div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-50 via-stone-50 to-orange-50 p-8 md:p-12 shadow-2xl relative group hover:shadow-pink-200/50 transition-shadow duration-500">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0icGFwZXIiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cGF0aCBkPSJNMCAwIEwxMDAgMTAwIE0xMDAgMCBMMCAxMDAiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIwLjIiIG9wYWNpdHk9IjAuMDMiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSJ1cmwoI3BhcGVyKSIvPjwvc3ZnPg==')] opacity-40"></div>

              <div className="absolute -top-1 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-200 to-transparent opacity-50"></div>
              <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-200 to-transparent opacity-50"></div>
              <div className="absolute -left-1 top-0 h-full w-1 bg-gradient-to-b from-transparent via-amber-200 to-transparent opacity-50"></div>
              <div className="absolute -right-1 top-0 h-full w-1 bg-gradient-to-b from-transparent via-amber-200 to-transparent opacity-50"></div>

              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Sparkles className="text-rose-300" size={16} />
              </div>
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Sparkles className="text-pink-300" size={16} />
              </div>

              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h1 className="font-serif text-4xl md:text-5xl text-rose-900 mb-2" style={{ fontFamily: "'Dancing Script', cursive" }}>
                    My Dearest Love
                  </h1>
                  <div className="flex items-center justify-center gap-2">
                    <Heart className="text-pink-400" size={20} fill="currentColor" />
                    <div className="h-px w-16 bg-gradient-to-r from-pink-300 to-transparent"></div>
                  </div>
                </div>

                <div className="space-y-6 text-gray-800 leading-relaxed" style={{ fontFamily: "'Kalam', cursive" }}>
                  <p className="text-base md:text-lg first-letter:text-5xl first-letter:text-rose-400 first-letter:mr-1 first-letter:float-left">
                    I know sorry can sound small sometimes  but I really mean it. I messed up but I Just wanted you to know that I'm here  still caring, waiting and loving you. You mean too much to me to leave things like this.
                  </p>

                  <p className="text-base md:text-lg indent-8">
                   I'd rather hear your laugh, watch you smile or doing anything that makes you happy than to see you upset because of me. You dont deserve the things that hurt you least from me.
                  </p>


                </div>

                <div className="mt-12 flex flex-col items-end">
                  <div className="text-right">
                    <p className="text-xl md:text-2xl text-rose-900 mb-2" style={{ fontFamily: "'Dancing Script', cursive" }}>
                      With all my love and sincerest regrets,
                    </p>
                    <div className="flex items-center justify-end gap-2 mb-4">
                      <div className="h-px w-24 bg-gradient-to-l from-pink-300 to-transparent"></div>
                      <Heart className="text-pink-400" size={18} fill="currentColor" />
                    </div>
                    <p className="text-2xl md:text-3xl text-rose-800" style={{ fontFamily: "'Dancing Script', cursive" }}>
                      Always Yours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 w-16 h-16 opacity-70">
              <div className="absolute inset-0 bg-rose-300 rounded-full mix-blend-multiply animate-pulse-slow"></div>
              <div className="absolute inset-2 bg-pink-200 rounded-full mix-blend-multiply animate-pulse-slow" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-pink-600/60 text-sm" style={{ fontFamily: "'Crimson Text', serif" }}>
              Made with love and hope for forgiveness
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
