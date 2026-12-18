import { Section } from './Section'

// Android APK is served from the same host. Until the file is uploaded, the server
// redirects /download/app.apk to a short "coming soon" page, so the link never 404s.
const APK_URL = '/download/app.apk'

export function Download() {
  return (
    <Section
      id="download"
      title="Get the app"
      lead="Scan the code with an Android phone to install Nourish, or download the APK directly."
    >
      <div className="download-grid">
        <div className="download-copy">
          <ol className="download-steps">
            <li>Open the camera on your Android phone.</li>
            <li>Point it at the QR code and tap the link.</li>
            <li>Allow installing the app, then open Nourish.</li>
          </ol>
          <div className="cta-row">
            <a className="btn btn-filled" href={APK_URL}>Download for Android</a>
            <a className="btn btn-tonal" href="#how-it-works">See how it works</a>
          </div>
          <p className="download-note">
            iOS isn&rsquo;t available for direct download &mdash; Apple requires apps to be installed
            through TestFlight or the App Store.
          </p>
        </div>
        <div className="qr-card">
          <img src="/app-qr.png" width="200" height="200" alt="QR code to install the Nourish Android app" />
          <span>yiyi-cloud.duckdns.org</span>
        </div>
      </div>
    </Section>
  )
}
