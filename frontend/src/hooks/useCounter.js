
import { useState, useEffect, useCallback, useMemo } from "react";
import { Contract } from "ethers";
import {
  CONTRACT_ADDRESS,
  COUNTER_ABI,
} from "../config/contract";

export function useCounter(signer) {
  const [count, setCount] = useState("0");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [transactionHash, setTransactionHash] = useState("");

  const contract = useMemo(
  () =>
    signer
      ? new Contract(CONTRACT_ADDRESS, COUNTER_ABI, signer)
      : null,
  [signer]
);

  const refreshCount = useCallback(async () => {
    if (!contract) return;

    try {
      const currentCount = await contract.count();
      setCount(currentCount.toString());
      setError("");
    } catch (err) {
      console.error("Failed to read counter:", err);
      setError("Unable to read counter value.");
    }
  }, [contract]);

  const executeTransaction = async (operation) => {
    if (!contract) {
      setError("Connect your wallet first.");
      return;
    }

    try {
      setIsLoading(true);
      setError("");
      setTransactionHash("");

      const tx = await contract[operation]();

      setTransactionHash(tx.hash);

      await tx.wait();

      await refreshCount();
    } catch (err) {
      console.error("Transaction failed:", err);
      setError(
        err.reason ||
        err.shortMessage ||
        err.message ||
        "Transaction failed."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const increment = () => executeTransaction("increment");
  const decrement = () => executeTransaction("decrement");
  const reset = () => executeTransaction("reset");

  useEffect(() => {
  if (!contract) return;

  let cancelled = false;

  const loadCount = async () => {
    try {
      const currentCount = await contract.count();

      if (!cancelled) {
        setCount(currentCount.toString());
        setError("");
      }
    } catch (err) {
      console.error("Failed to read counter:", err);

      if (!cancelled) {
        setError("Unable to read counter value.");
      }
    }
  };

  loadCount();

  return () => {
    cancelled = true;
  };
}, [contract]);

  return {
    count,
    isLoading,
    error,
    transactionHash,
    refreshCount,
    increment,
    decrement,
    reset,
  };
}
