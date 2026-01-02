import { useEffect } from 'react'

function App() {
  useEffect(() => {
    // Ensure the Laylo SDK script is loaded
    if (!document.querySelector('script[src="https://embed.laylo.com/laylo-sdk.js"]')) {
      const script = document.createElement('script')
      script.src = 'https://embed.laylo.com/laylo-sdk.js'
      script.async = true
      document.head.appendChild(script)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full text-center">
          {/* Logo/Title */}
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-gold mb-12">
            Darkim Be Allah Christ
          </h1>

          {/* Laylo Embed Section */}
          <div className="laylo-embed-container mb-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-gold mb-3">
              Join The Archives
            </h2>
            <p className="text-gray-300 mb-6 max-w-xl mx-auto">
              Get exclusive drops, unreleased music, and direct updates. No algorithms - just direct connection.
            </p>
            <div className="flex justify-center">
              <iframe
                id="laylo-drop-af80bf7e-ead2-48f6-a325-74920f9dc42a"
                frameBorder={0}
                scrolling="no"
                allow="web-share"
                style={{
                  width: '1px',
                  minWidth: '100%',
                  maxWidth: '500px',
                  border: 'none'
                }}
                src="https://embed.laylo.com?dropId=af80bf7e-ead2-48f6-a325-74920f9dc42a&color=e0ae13&minimal=false&theme=dark&customTitle=Join%20The%20Archives"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center mb-16">
            <div className="h-px bg-gold/30 flex-1 max-w-[100px]"></div>
            <span className="px-4 text-gold/60 text-sm">OR</span>
            <div className="h-px bg-gold/30 flex-1 max-w-[100px]"></div>
          </div>

          {/* Patreon CTA */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
              Join The Inner Circle
            </h2>
            <p className="text-gray-300 mb-6 max-w-lg mx-auto">
              Exclusive access to unreleased music, knowledge drops, live Q&As, and direct connection with Darkim. No algorithms - just authentic hip-hop culture.
            </p>
            <a
              href="https://www.patreon.com/cw/RandomJewels"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg px-8 py-4 inline-block"
            >
              Join on Patreon
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center border-t border-gold/20">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Darkim Be Allah Christ. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
