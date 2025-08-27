import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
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
                Home
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="fade-in">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Welcome to Harry's Games
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Play the best games directly in your browser. Choose between creative building, intense racing action, classic Snake, and exciting Spribe casino games!
            </p>
          </div>

          {/* Game Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 max-w-7xl mx-auto mb-8">


            <div className="game-card bg-card rounded-xl p-8 border border-border hover:border-primary cursor-pointer group transition-all duration-300 hover:shadow-lg" data-testid="card-minecraft">
              <a href="/minecraft.html" target="_blank" rel="noopener noreferrer" className="block text-center">
                <div className="w-24 h-24 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="w-5 h-5 bg-emerald-600 rounded-sm"></div>
                    <div className="w-5 h-5 bg-amber-600 rounded-sm"></div>
                    <div className="w-5 h-5 bg-stone-600 rounded-sm"></div>
                    <div className="w-5 h-5 bg-blue-600 rounded-sm"></div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">Minecraft</h3>
                <p className="text-muted-foreground mb-6 text-base">Full Minecraft 1.12 client in your browser</p>
                <button 
                  data-testid="button-play-minecraft"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg transition-colors text-lg font-medium"
                >
                  Play Now
                </button>
              </a>
            </div>

            <div className="game-card bg-card rounded-xl p-8 border border-border hover:border-primary cursor-pointer group transition-all duration-300 hover:shadow-lg" data-testid="card-smash-karts">
              <Link href="/smash-karts" className="block text-center">
                <div className="w-24 h-24 bg-red-500/20 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                  <div className="flex items-center justify-center space-x-1">
                    <div className="w-6 h-4 bg-red-500 rounded-sm transform rotate-12"></div>
                    <div className="w-4 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">Smash Karts</h3>
                <p className="text-muted-foreground mb-6 text-base">Battle kart racing with power-ups and mayhem</p>
                <button 
                  data-testid="button-play-smash-karts"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg transition-colors text-lg font-medium"
                >
                  Play Now
                </button>
              </Link>
            </div>

            <div className="game-card bg-card rounded-xl p-8 border border-border hover:border-primary cursor-pointer group transition-all duration-300 hover:shadow-lg" data-testid="card-google-snake">
              <Link href="/google-snake" className="block text-center">
                <div className="w-24 h-24 bg-green-500/20 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                  <div className="flex items-center justify-center space-x-1">
                    <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <div className="w-4 h-4 bg-green-400 rounded-full"></div>
                    <div className="w-4 h-4 bg-green-300 rounded-full"></div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">Modded Google Snake</h3>
                <p className="text-muted-foreground mb-6 text-base">Enhanced Snake game with mods and custom features</p>
                <button 
                  data-testid="button-play-google-snake"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg transition-colors text-lg font-medium"
                >
                  Play Now
                </button>
              </Link>
            </div>

            <div className="game-card bg-card rounded-xl p-6 border border-border hover:border-primary cursor-pointer group transition-all duration-300 hover:shadow-lg" data-testid="card-spribe-aviator">
              <Link href="/spribe-aviator" className="block text-center">
                <div className="w-20 h-20 bg-red-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                  <div className="w-8 h-6 bg-red-500 rounded-lg transform rotate-45"></div>
                </div>
                <h3 className="text-xl font-bold mb-2">Aviator</h3>
                <p className="text-muted-foreground mb-4 text-sm">Fast-paced crash game</p>
                <button 
                  data-testid="button-play-aviator"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded-lg transition-colors text-sm font-medium"
                >
                  Play Now
                </button>
              </Link>
            </div>

            <div className="game-card bg-card rounded-xl p-6 border border-border hover:border-primary cursor-pointer group transition-all duration-300 hover:shadow-lg" data-testid="card-spribe-mines">
              <Link href="/spribe-mines" className="block text-center">
                <div className="w-20 h-20 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                  <div className="grid grid-cols-3 gap-1">
                    <div className="w-2 h-2 bg-yellow-600 rounded"></div>
                    <div className="w-2 h-2 bg-yellow-500 rounded"></div>
                    <div className="w-2 h-2 bg-yellow-600 rounded"></div>
                    <div className="w-2 h-2 bg-yellow-500 rounded"></div>
                    <div className="w-2 h-2 bg-red-500 rounded"></div>
                    <div className="w-2 h-2 bg-yellow-500 rounded"></div>
                    <div className="w-2 h-2 bg-yellow-600 rounded"></div>
                    <div className="w-2 h-2 bg-yellow-500 rounded"></div>
                    <div className="w-2 h-2 bg-yellow-600 rounded"></div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">Mines</h3>
                <p className="text-muted-foreground mb-4 text-sm">Minesweeper betting</p>
                <button 
                  data-testid="button-play-mines"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded-lg transition-colors text-sm font-medium"
                >
                  Play Now
                </button>
              </Link>
            </div>

            <div className="game-card bg-card rounded-xl p-6 border border-border hover:border-primary cursor-pointer group transition-all duration-300 hover:shadow-lg" data-testid="card-spribe-plinko">
              <Link href="/spribe-plinko" className="block text-center">
                <div className="w-20 h-20 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                  <div className="flex flex-col items-center space-y-1">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <div className="flex space-x-2">
                      <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                      <div className="w-1 h-1 bg-purple-300 rounded-full"></div>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                      <div className="w-1 h-1 bg-purple-300 rounded-full"></div>
                      <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">Plinko</h3>
                <p className="text-muted-foreground mb-4 text-sm">Ball drop multipliers</p>
                <button 
                  data-testid="button-play-plinko"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded-lg transition-colors text-sm font-medium"
                >
                  Play Now
                </button>
              </Link>
            </div>

            <div className="game-card bg-card rounded-xl p-6 border border-border hover:border-primary cursor-pointer group transition-all duration-300 hover:shadow-lg" data-testid="card-spribe-dice">
              <Link href="/spribe-dice" className="block text-center">
                <div className="w-20 h-20 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-0.5">
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">Dice</h3>
                <p className="text-muted-foreground mb-4 text-sm">Classic dice rolling</p>
                <button 
                  data-testid="button-play-dice"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 rounded-lg transition-colors text-sm font-medium"
                >
                  Play Now
                </button>
              </Link>
            </div>
          </div>


        </div>
      </main>
    </div>
  );
}
