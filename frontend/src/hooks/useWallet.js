
import { useState, useEffect, useCallback } from "react";
import { BrowserProvider } from "ethers";
import { SEPOLIA_CHAIN_ID } from "../config/contract";

export function useWallet() {
const [account, setAccount] = useState(null);
const [provider, setProvider] = useState(null);
const [signer, setSigner] = useState(null);
const [isConnecting, setIsConnecting] = useState(false);
const [error, setError] = useState("");

const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
    setError("MetaMask is not installed.");
    return;
    }

    try {
    setIsConnecting(true);
    setError("");

    await window.ethereum.request({
        method: "eth_requestAccounts",
    });

    let chainId = await window.ethereum.request({
        method: "eth_chainId",
    });

    if (chainId !== SEPOLIA_CHAIN_ID) {
        await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SEPOLIA_CHAIN_ID }],
        });
    }

    const browserProvider = new BrowserProvider(window.ethereum);
    const walletSigner = await browserProvider.getSigner();
    const walletAddress = await walletSigner.getAddress();

    setProvider(browserProvider);
    setSigner(walletSigner);
    setAccount(walletAddress);

    } catch (err) {
    console.error("Wallet connection error:", err);
    setError(err.shortMessage || err.message || "Connection failed.");
    } finally {
    setIsConnecting(false);
    }
}, []);

useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = async (accounts) => {
    if (accounts.length === 0) {
        setAccount(null);
        setProvider(null);
        setSigner(null);
        return;
    }

    try {
        const browserProvider = new BrowserProvider(window.ethereum);
        const walletSigner = await browserProvider.getSigner(accounts[0]);

        setProvider(browserProvider);
        setSigner(walletSigner);
        setAccount(accounts[0]);
        setError("");
    } catch (err) {
        console.error("Account update error:", err);
        setError("Unable to update connected account.");
    }
};

    const handleChainChanged = () => {
    window.location.reload();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
    window.ethereum.removeListener(
        "accountsChanged",
        handleAccountsChanged
    );
    window.ethereum.removeListener(
        "chainChanged",
        handleChainChanged
    );
    };
}, [connectWallet]);

return {
    account,
    provider,
    signer,
    isConnecting,
    error,
    connectWallet,
};
}
