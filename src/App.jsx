import { useState } from 'react';
import { Image, Music, Lightbulb } from 'lucide-react';
import ImageTab from './components/ImageTab';
import AudioTab from './components/AudioTab';
import PromptTab from './components/PromptTab';

function App() {
  const [activeTab, setActiveTab] = useState('image');

  return (
    <>
      <div className="background-elements">
        <div className="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
      </div>

      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">Tools<span>Lagoo</span></h1>
          <p className="app-subtitle">Quick tools for image and audio processing and Prompt Fixing</p>
        </header>

        <nav className="tab-nav">
          <button
            className={`tab-btn ${activeTab === 'image' ? 'active' : ''}`}
            onClick={() => setActiveTab('image')}
          >
            <Image size={20} />
            Image Processing
          </button>
          <button
            className={`tab-btn ${activeTab === 'audio' ? 'active' : ''}`}
            onClick={() => setActiveTab('audio')}
          >
            <Music size={20} />
            Audio Processing
          </button>
          <button
            className={`tab-btn ${activeTab === 'prompt' ? 'active' : ''}`}
            onClick={() => setActiveTab('prompt')}
          >
            <Lightbulb size={20} />
            AI Prompt Fixing
          </button>
        </nav>

        <main className="glass-panel fade-in" style={{ padding: '2rem', minHeight: '500px' }}>
          {activeTab === 'image' && <ImageTab />}
          {activeTab === 'audio' && <AudioTab />}
          {activeTab === 'prompt' && <PromptTab />}
        </main>
      </div>
    </>
  );
}

export default App;
