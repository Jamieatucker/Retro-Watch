import { AppHeader } from './components/organisms/AppHeader';
import { ConverterWizard } from './components/organisms/ConverterWizard';

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-crt-bg text-phosphor">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,hsl(var(--crt-bg)),hsl(210_10%_8%),hsl(var(--crt-bg)))]"
        aria-hidden="true"
      />
      <div className="relative flex min-h-screen flex-col">
        <AppHeader />
        <main id="main" className="flex-1">
          <ConverterWizard />
        </main>
        <footer className="border-t border-crt-border px-4 py-6 text-center font-body text-xs text-crt-muted">
          Retro Watch runs conversion locally in your browser. Files stay on
          your device.
        </footer>
      </div>
    </div>
  );
}

export default App;
