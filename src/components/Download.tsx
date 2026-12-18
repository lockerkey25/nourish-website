import { useEffect, useState } from 'react'
import { Section } from './Section'

// Android APK is served from the same host. Until the file is uploaded, the server
// redirects /download/app.apk to a short "coming soon" page, so the link never 404s.
const APK_URL = '/download/app.apk'

// The iOS demo runs through Expo Go. A background service publishes the current
// tunnel URL to /ios/tunnel-url.json and a matching QR to /ios/ios-qr.png.
// The tunnel URL changes when the service restarts, so we read it at runtime.
interface TunnelState {
  status: 'loading' | 'ready' | 'offline'
  url?: string
}

function useTunnelUrl(): TunnelState {
  const [state, setState] = useState<TunnelState>({ status: 'loading' })
  useEffect(() => {
    let cancelled = false
    const load = () => {
      // Cache-bust so a restarted tunnel is picked up without a hard refresh.
      fetch(`/ios/tunnel-url.json?t=${Date.now()}`)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error('offline'))))
        .then((d: { url?: string }) => {
          if (cancelled) return
          if (d.url) setState({ status: 'ready', url: d.url })
          else setState({ status: 'offline' })
        })
        .catch(() => !cancelled && setState({ status: 'offline' }))
    }
    load()
    const id = setInterval(load, 15000) // refresh in case the tunnel URL changes
    return () => {
      cancelled = true
      clearInterval(id)
    }
  }, [])
  return state
}

export function Download() {
  const tunnel = useTunnelUrl()
  return (
    <Section
      id="download"
      title="Get the app"
      lead="Install Nourish on Android directly, or try it on iPhone through Expo Go."
    >
      <div className="platform-grid">
        {/* ── Android ── */}
        <div className="platform-card">
          <h3>Android</h3>
          <p className="platform-sub">Install the app directly.</p>
          <div className="qr-card">
            <img src="/app-qr.png" width="180" height="180" alt="QR code to install the Nourish Android app" />
            <span>Scan to download the APK</span>
          </div>
          <ol className="download-steps">
            <li>Open your phone camera and scan the code.</li>
            <li>Tap the link to download the APK.</li>
            <li>Allow installing, then open Nourish.</li>
          </ol>
          <a className="btn btn-filled" href={APK_URL}>Download for Android</a>
        </div>

        {/* ── iOS (Expo Go demo) ── */}
        <div className="platform-card">
          <h3>iPhone &mdash; demo</h3>
          <p className="platform-sub">Runs inside Expo Go (temporary demo).</p>

          {tunnel.status === 'ready' && (
            <>
              <div className="qr-card">
                <img src={`/ios/ios-qr.png?t=${Date.now()}`} width="180" height="180" alt="QR code to open the Nourish demo in Expo Go" />
                <span>Scan with the Expo Go app</span>
              </div>
              <ol className="download-steps">
                <li>Install <strong>Expo Go</strong> from the App Store and sign in.</li>
                <li>Open Expo Go and scan this code (or use the phone camera).</li>
                <li>The Nourish demo loads inside Expo Go.</li>
              </ol>
            </>
          )}

          {tunnel.status !== 'ready' && (
            <div className="ios-offline">
              <p className="platform-sub">The iPhone demo isn&rsquo;t live right now.</p>
              <ol className="download-steps">
                <li>Install <strong>Expo Go</strong> from the App Store and sign in.</li>
                <li>A QR code appears here when the demo is running.</li>
              </ol>
            </div>
          )}

          <p className="download-note">
            iOS can&rsquo;t install an app from a direct download &mdash; Apple only allows
            TestFlight or the App Store. This demo uses Expo Go instead.
          </p>
        </div>
      </div>
    </Section>
  )
}
