import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Zap, Layers, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 backdrop-blur-sm bg-background/80 border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg" data-testid="text-logo">ReactApp</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 flex-wrap">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">Features</a>
              <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">About</a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">Contact</a>
            </nav>
            <Button data-testid="button-get-started">Get Started</Button>
          </div>
        </div>
      </header>

      <main>
        <section className="py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6" data-testid="text-hero-title">
                Build Modern Apps with React & Vite
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-hero-description">
                A lightning-fast development experience with hot module replacement, 
                TypeScript support, and an optimized build process.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" data-testid="button-start-building">
                  Start Building
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" data-testid="button-learn-more">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4" data-testid="text-features-title">
                Why Choose This Stack?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-features-description">
                Everything you need to build production-ready applications
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card data-testid="card-feature-fast">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Lightning Fast</CardTitle>
                  <CardDescription>
                    Vite provides instant server start and blazing fast HMR
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Experience sub-second hot module replacement that keeps your development flow smooth and uninterrupted.
                  </p>
                </CardContent>
              </Card>

              <Card data-testid="card-feature-typescript">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Code className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>TypeScript Ready</CardTitle>
                  <CardDescription>
                    Full TypeScript support out of the box
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Catch errors early with static type checking and enjoy better IDE support with intelligent code completion.
                  </p>
                </CardContent>
              </Card>

              <Card data-testid="card-feature-components">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Layers className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>Component Library</CardTitle>
                  <CardDescription>
                    Beautiful, accessible UI components included
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Pre-built shadcn/ui components with Tailwind CSS for rapid, consistent UI development.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="about" className="py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4" data-testid="text-about-title">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground mb-8" data-testid="text-about-description">
                This template gives you everything you need to build your next great idea. 
                Start customizing and make it your own.
              </p>
              <Button size="lg" data-testid="button-explore-docs">
                Explore Documentation
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="py-12 border-t">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-medium text-sm" data-testid="text-footer-logo">ReactApp</span>
            </div>
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              Built with React, Vite, and Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
