import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Maximize, Minimize } from "lucide-react";

export default function SpribeMiniRoulette() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    const gameFrame = document.getElementById('spribe-mini-roulette-frame');
    if (!document.fullscreenElement) {
      gameFrame?.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.log(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">HG</span>
              </div>
              <h1 className="text-xl font-bold text-foreground">Harry's Games</h1>
            </div>
            <Link href="/">
              <button 
                data-testid="button-home"
                className="px-4 py-2 bg-muted hover:bg-primary text-muted-foreground hover:text-primary-foreground rounded-lg transition-colors"
              >
                ← Back to Games
              </button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold mb-2">Spribe - Mini Roulette</h2>
          <p className="text-muted-foreground">
            Compact roulette game with fast-paced action
          </p>
        </div>

        <div className="bg-card rounded-lg shadow-lg overflow-hidden relative">
          <button
            data-testid="button-fullscreen"
            onClick={toggleFullscreen}
            className="absolute top-4 right-4 z-10 bg-background/80 hover:bg-background text-foreground p-2 rounded-lg backdrop-blur-sm transition-all duration-200 border border-border/50 hover:border-primary"
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullscreen ? (
              <Minimize className="w-5 h-5" />
            ) : (
              <Maximize className="w-5 h-5" />
            )}
          </button>
          
          <iframe
            id="spribe-mini-roulette-frame"
            data-testid="iframe-spribe-mini-roulette"
            src="https://demo.spribe.io/launch/dice?currency=USD&lang=EN&return_url=https://spribe.co/games"
            className="w-full h-screen"
            style={{ height: "80vh", minHeight: "600px" }}
            frameBorder="0"
            allowFullScreen
            title="Spribe Mini Roulette Game"
          />
        </div>
      </main>
    </div>
  );
}