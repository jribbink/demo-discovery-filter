"use client";

import { FlowProvider } from "@onflow/react-sdk";

export default function FlowProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FlowProvider
      config={{
        accessNodeUrl: "https://rest-mainnet.onflow.org",
        flowNetwork: "mainnet",
        discoveryWallet: "https://fcl-discovery.onflow.org/authn",
        appDetailTitle: "Discovery Filter Demo",
        appDetailIcon: "https://placekitten.com/g/200/200",
        appDetailDescription:
          "Demo of discoveryAuthnExclude and discoveryAuthnInclude features",
        appDetailUrl: "https://github.com/onflow/fcl-js",
        // Exclude Blocto wallet from discovery
        discoveryAuthnExclude: ["blocto"],
        // Include opt-in wallets like Dapper and Ledger
        discoveryAuthnInclude: ["dapper-wallet", "ledger"],
      }}
      darkMode={false}
    >
      {children}
    </FlowProvider>
  );
}
