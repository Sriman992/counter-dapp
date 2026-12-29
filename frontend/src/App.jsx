
import { useWallet } from "./hooks/useWallet";
import { useCounter } from "./hooks/useCounter";
import "./App.css";

function App() {
  const {
    account,
    signer,
    isConnecting,
    error: walletError,
    connectWallet,
  } = useWallet();

  const {
    count,
    isLoading,
    error: counterError,
    transactionHash,
    increment,
    decrement,
    reset,
  } = useCounter(signer);

  const shortAddress = account
    ? `${account.slice(0, 6)}...${account.slice(-4)}`
    : "";

  return (
    <main className="app">
      <header className="navbar">
        <h2>Counter DApp</h2>

        <button
          className="wallet-button"
          onClick={connectWallet}
          disabled={isConnecting}
        >
          {isConnecting
            ? "Connecting..."
            : account
              ? shortAddress
              : "Connect Wallet"}
        </button>
      </header>

      <section className="counter-container">
        <p className="network-label">
          ETHEREUM SEPOLIA
        </p>

        <h1>Smart Counter</h1>

        <div className="counter-card">
          <p className="counter-label">Current Count</p>

          <div className="count-display">
            {count}
          </div>

          <div className="counter-actions">
            <button
              onClick={decrement}
              disabled={!account || isLoading}
            >
              −
            </button>

            <button
              onClick={increment}
              disabled={!account || isLoading}
            >
              +
            </button>
          </div>

          <button
            className="reset-button"
            onClick={reset}
            disabled={!account || isLoading}
          >
            Reset Counter
          </button>

          {isLoading && (
            <p className="status">
              Transaction processing...
            </p>
          )}

          {walletError && (
            <p className="error">{walletError}</p>
          )}

          {counterError && (
            <p className="error">{counterError}</p>
          )}

          {transactionHash && (
            <a
              className="transaction-link"
              href={`https://sepolia.etherscan.io/tx/${transactionHash}`}
              target="_blank"
              rel="noreferrer"
            >
              View transaction on Etherscan
            </a>
          )}
        </div>

        <p className="footer-text">
          Powered by Ethereum Sepolia
        </p>
      </section>
    </main>
  );
}

export default App;
