"use client";

import { useFlowCurrentUser, Connect } from "@onflow/react-sdk";

export default function WalletConnect() {
  const { user } = useFlowCurrentUser();

  return (
    <div className="wallet-section">
      <h2>Wallet Connection</h2>
      <div className="connect-wrapper">
        <Connect />
      </div>
      
      {user?.loggedIn && (
        <div className="user-info">
          <p>✅ Connected</p>
          <p className="address">Address: {user.addr}</p>
        </div>
      )}
      
      {!user?.loggedIn && (
        <div className="info-box">
          <p className="info">
            ℹ️ <strong>Note:</strong> When you click connect:
          </p>
          <ul>
            <li>Blocto will be <strong>excluded</strong></li>
            <li>Dapper Wallet will be <strong>included</strong> (opt-in wallet)</li>
            <li>Ledger will be <strong>included</strong> (opt-in wallet)</li>
          </ul>
        </div>
      )}
    </div>
  );
}
