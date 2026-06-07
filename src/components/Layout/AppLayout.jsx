import Sidebar from './Sidebar';
import TopBar from './TopBar';
import PlayerBar from './PlayerBar';

export default function AppLayout({ children, titulo }) {
  return (
    <div className="flex h-screen bg-spotify-black overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-60 overflow-hidden">
        <TopBar titulo={titulo} />
        <main className="flex-1 overflow-y-auto pb-24 bg-gradient-to-b from-spotify-darker/50 to-spotify-black">
          <div className="p-8 animate-fade-in">
            {children}
          </div>
        </main>
      </div>
      <PlayerBar />
    </div>
  );
}
