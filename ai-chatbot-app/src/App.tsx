import { useState, useEffect } from 'react';
import Auth from './components/Auth';
import ChatInterface from './components/ChatInterface';
import { authService } from './lib/database';
import './styles/global.css';
import { SplineScene } from './components/ui/splite';
import { SplineSceneBasic } from './components/ui/demo';


export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check current session
    authService.getCurrentUser()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));

    // Listen for auth changes
    const { data: { subscription } } = authService.onAuthStateChange(
      (_event: any, session: any) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen font-mono text-zinc-500">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex overflow-hidden">
        {/* Left Side: Auth Content (70%) */}
        <div className="basis-[70%] flex flex-col items-center justify-center p-8 lg:p-12 relative z-10 bg-zinc-950">
          <div className="w-full max-w-md">
            <Auth onAuth={() => { }} />
          </div>
        </div>

        {/* Right Side: 3D Scene (30%) */}
        <div className="basis-[30%] hidden lg:block bg-zinc-900 border-l border-white/5 relative">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="p-4">
        <SplineSceneBasic />
      </div>
      <ChatInterface user={user} onSignOut={() => setUser(null)} />
    </div>
  );
}
