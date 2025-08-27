import { Link } from "wouter";

interface GameLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function GameLayout({ title, description, children }: GameLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">GZ</span>
              </div>
              <h1 className="text-xl font-bold text-foreground">GameZone</h1>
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
        <div className="max-w-md mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold mb-2">{title}</h2>
            <p className="text-muted-foreground">{description}</p>
          </div>
          
          {children}
        </div>
      </main>
    </div>
  );
}
