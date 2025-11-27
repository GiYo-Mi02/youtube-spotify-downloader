import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { ArrowUpRight, Download, Headphones, ListMusic, Music2, Youtube, Zap } from 'lucide-react';
import { createClient } from "../../supabase/server";
import Link from "next/link";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-600/10 to-background" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Headphones className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary">Bulk Music Downloader</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-purple-500 to-purple-600 bg-clip-text text-transparent">
                Download Music
              </span>
              <br />
              <span className="text-foreground">From Your Favorite Playlists</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Paste a YouTube or Spotify playlist URL and download multiple songs at once. 
              Choose your format, quality, and manage your downloads with ease.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/dashboard" 
                className="inline-flex items-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-primary to-purple-600 rounded-xl hover:from-primary/90 hover:to-purple-600/90 transition-all shadow-lg shadow-primary/25"
              >
                Start Downloading
                <ArrowUpRight className="ml-2 w-5 h-5" />
              </Link>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Youtube className="h-6 w-6 text-red-500" />
                <Music2 className="h-6 w-6 text-green-500" />
                <span className="text-sm">YouTube & Spotify supported</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to download and manage your music collection
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: <ListMusic className="w-6 h-6" />, 
                title: "Playlist Support", 
                description: "Paste any YouTube or Spotify playlist URL and instantly see all tracks" 
              },
              { 
                icon: <Download className="w-6 h-6" />, 
                title: "Bulk Downloads", 
                description: "Select multiple tracks and download them all at once with queue management" 
              },
              { 
                icon: <Zap className="w-6 h-6" />, 
                title: "Format Options", 
                description: "Choose between MP3, WAV, or FLAC formats with various quality settings" 
              },
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-card rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
                <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                  <div className="text-primary">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">MP3</div>
              <div className="text-white/80">Most Popular Format</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">320kbps</div>
              <div className="text-white/80">Maximum Quality</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">∞</div>
              <div className="text-white/80">Unlimited Downloads</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Download?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start downloading your favorite music from YouTube and Spotify playlists today.
          </p>
          <Link 
            href="/dashboard" 
            className="inline-flex items-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-primary to-purple-600 rounded-xl hover:from-primary/90 hover:to-purple-600/90 transition-all"
          >
            Get Started Now
            <ArrowUpRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
