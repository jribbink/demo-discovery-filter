# Flow Discovery Filter Demo

A simple Next.js project demonstrating the `discoveryAuthnExclude` and `discoveryAuthnInclude` features in the Flow React SDK.

## Features

This demo showcases two powerful configuration options for controlling wallet discovery:

- **discoveryAuthnExclude**: Exclude specific wallet providers from the Flow discovery service
- **discoveryAuthnInclude**: Include opt-in wallets that aren't shown by default

## Configuration

```tsx
<FlowProvider
  config={{
    discoveryAuthnExclude: ["blocto"],
    discoveryAuthnInclude: ["dapper-wallet", "ledger"]
  }}
>
  <App />
</FlowProvider>
```

When users connect their wallet:
- `blocto` will be **excluded** from the list
- `dapper-wallet` and `ledger` will be **included** as opt-in wallets

## Available Wallet Options

You can use these wallet identifiers with the configuration options:

- `flow-wallet` - Flow Reference Wallet
- `nufi` - NuFi Wallet
- `blocto` - Blocto (excluded in this demo)
- `ledger` - Ledger Hardware Wallet (opt-in, included in this demo)
- `dapper-wallet` - Dapper Wallet (opt-in, included in this demo)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Test the features:**
   - Click "Connect Wallet"
   - Notice that `blocto` is **not shown** in the discovery modal (excluded)
   - Notice that `dapper-wallet` and `ledger` **are shown** in the discovery modal (opt-in wallets, included)
   - Other wallets like Blocto, Lilico, etc. will still appear

## Related

- [Flow React SDK Documentation](https://developers.flow.com/build/tools/react-sdk)
- [discoveryAuthnExclude PR #2696](https://github.com/onflow/fcl-js/pull/2696)

## Built With

- [Next.js 14](https://nextjs.org/)
- [Flow React SDK](https://developers.flow.com/build/tools/react-sdk)
- TypeScript

