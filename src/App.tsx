import { AppFooter } from './components/AppFooter'
import { AppIntro } from './components/AppIntro'
import { ColorsSection } from './components/ColorsSection'
import { ContentSection } from './components/ContentSection'
import { DotsSection } from './components/DotsSection'
import { FrameSection } from './components/FrameSection'
import { Header } from './components/Header'
import { LogoSection } from './components/LogoSection'
import { OutputSection } from './components/OutputSection'
import { PresetBar } from './components/PresetBar'
import { Preview } from './components/Preview'
import { Toast } from './components/Toast'
import { useClipboardConfig } from './hooks/useClipboardConfig'
import { useConfigState } from './hooks/useConfigState'
import { useQrExport } from './hooks/useQrExport'
import { useSharedStyle } from './hooks/useSharedStyle'
import { useTheme } from './hooks/useTheme'
import { useToast } from './hooks/useToast'

function App() {
  const { toast, showToast, dismissToast } = useToast()
  const { theme, toggleTheme } = useTheme()
  const {
    config,
    setConfig,
    update,
    applyPreset,
    handleLogoSet,
    handleLogoClear,
    handleLoadConfig,
    handleReset,
  } = useConfigState(showToast)
  const { busy, exportError, setExportError, handleDownload, handleCopyImage } =
    useQrExport(config, showToast)
  const { handleCopyConfig, handleCopyShareLink } = useClipboardConfig(
    config,
    showToast,
  )
  useSharedStyle(setConfig, setExportError, showToast)

  return (
    <div className="min-h-dvh bg-app">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:shadow-lg"
      >
        Skip to content settings
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 sm:py-8">
        <AppIntro />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-start">
          <div className="order-2 space-y-4 lg:order-1">
            <PresetBar onApply={applyPreset} />
            <ContentSection config={config} update={update} />
            <ColorsSection config={config} update={update} />
            <DotsSection config={config} update={update} />
            <LogoSection
              config={config}
              update={update}
              onLogoSet={handleLogoSet}
              onLogoClear={handleLogoClear}
            />
            <FrameSection config={config} update={update} />
            <OutputSection
              config={config}
              update={update}
              busy={busy}
              error={exportError}
              onDownload={handleDownload}
              onCopyImage={handleCopyImage}
              onCopyConfig={handleCopyConfig}
              onCopyShareLink={handleCopyShareLink}
              onLoadConfig={(next) => {
                handleLoadConfig(next)
                setExportError(null)
              }}
              onReset={() => {
                handleReset()
                setExportError(null)
              }}
            />
          </div>

          <div className="order-1 lg:order-2 lg:sticky lg:top-6">
            <Preview config={config} />
          </div>
        </div>
      </main>

      <AppFooter />
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  )
}

export default App
