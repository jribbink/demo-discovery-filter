"use client";

import WalletConnect from "./components/WalletConnect";

export default function Home() {
  return (
    <main className="container">
      <div className="header">
        <h1>🔍 Flow Discovery Filter Demo</h1>
        <p className="subtitle">
          Demonstrating <code>discoveryAuthnExclude</code> & <code>discoveryAuthnInclude</code>
        </p>
      </div>

      <div className="content">
        <div className="feature-card">
          <h2>About This Demo</h2>
          <p>
            This demo showcases the <strong>discoveryAuthnExclude</strong> and{" "}
            <strong>discoveryAuthnInclude</strong> configuration options in the Flow React SDK.
          </p>
          <div className="code-block">
            <pre>{`<FlowProvider
  config={{
    discoveryAuthnExclude: ["blocto"],
    discoveryAuthnInclude: ["dapper-wallet", "ledger"]
  }}
>
  <App />
</FlowProvider>`}</pre>
          </div>
          <p>
            <strong>discoveryAuthnExclude</strong>: Filters out specific wallets (e.g., Blocto)<br/>
            <strong>discoveryAuthnInclude</strong>: Adds opt-in wallets (e.g., Dapper Wallet, Ledger)
          </p>
        </div>

        <WalletConnect />

        <div className="info-card">
          <h3>Configuration Details</h3>
          <ul>
            <li>🚫 Excluded Wallet: <code>blocto</code></li>
            <li>✅ Included Wallets: <code>dapper-wallet</code> (opt-in), <code>ledger</code> (opt-in)</li>
            <li>🌐 Network: Flow Mainnet</li>
            <li>🔍 Discovery Service: Enabled</li>
          </ul>
        </div>

        <div className="info-card">
          <h3>Available Wallet Options</h3>
          <p className="note">
            These are the wallet identifiers you can use with{" "}
            <code>discoveryAuthnExclude</code> and <code>discoveryAuthnInclude</code>:
          </p>
          <div className="wallet-list">
            <div className="wallet-item">
              <code>flow-wallet</code>
              <span className="wallet-label">Flow Reference Wallet</span>
            </div>
            <div className="wallet-item">
              <code>nufi</code>
              <span className="wallet-label">NuFi Wallet</span>
            </div>
            <div className="wallet-item excluded">
              <code>blocto</code>
              <span className="wallet-label">Blocto (Excluded in this demo)</span>
            </div>
            <div className="wallet-item included">
              <code>ledger</code>
              <span className="wallet-label">Ledger Hardware Wallet (Opt-in, included in this demo)</span>
            </div>
            <div className="wallet-item included">
              <code>dapper-wallet</code>
              <span className="wallet-label">Dapper Wallet (Opt-in, included in this demo)</span>
            </div>
          </div>
          <p className="note">
            <strong>Tip:</strong> Use <code>discoveryAuthnExclude</code> to filter out wallets, and{" "}
            <code>discoveryAuthnInclude</code> to explicitly add opt-in wallets that aren't shown by default.
          </p>
        </div>
      </div>

      <footer className="footer">
        <p>
          Built with Next.js and{" "}
          <a
            href="https://developers.flow.com/build/tools/react-sdk"
            target="_blank"
            rel="noopener noreferrer"
          >
            Flow React SDK
          </a>
        </p>
      </footer>
    </main>
  );
}
