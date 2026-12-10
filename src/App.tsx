import { useState } from 'react';
import readmeRaw from '../README.md?raw';
import { TopBar, type AppView } from './components/TopBar';
import { MonographView } from './components/MonographView';
import { SimulatorView } from './components/SimulatorView';
import { ArchitectureView } from './components/ArchitectureView';
import { HardwareRoadmapView } from './components/HardwareRoadmapView';
import { GithubCertificatesView } from './components/GithubCertificatesView';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('monograph');
  const [exportSuccess, setExportSuccess] = useState(false);

  const handleExportReadme = () => {
    const blob = new Blob([readmeRaw], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 2500);
  };

  const handleSelectView = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeView={activeView}
        onSelectView={handleSelectView}
        onExportReadme={handleExportReadme}
        exportSuccess={exportSuccess}
      />

      <main className="flex-1">
        {activeView === 'monograph' && <MonographView onNavigate={handleSelectView} />}
        {activeView === 'simulator' && <SimulatorView />}
        {activeView === 'architecture' && <ArchitectureView />}
        {activeView === 'hardware' && <HardwareRoadmapView />}
        {activeView === 'github' && (
          <GithubCertificatesView onDownloadReadme={handleExportReadme} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-slate-600 sm:px-6 lg:px-8">
          <p>
            <strong>VORTEX MESH</strong> · Lead Architect & Author: <strong>Ilija Veljkovic</strong>{' '}
            · Fully Funded & Hardware-Provisioned by <strong>Vortex Systems</strong>
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleSelectView('github')}
              className="font-medium text-slate-700 hover:text-blue-700"
            >
              Provenance & Certificates
            </button>
            <button
              type="button"
              onClick={handleExportReadme}
              className="font-medium text-blue-700 hover:text-blue-800"
            >
              Download README.md
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
