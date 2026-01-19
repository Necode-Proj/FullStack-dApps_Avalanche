"use client";

import { useState } from "react";
import { useAccount, useConnect, useDisconnect, useReadContract, useWriteContract, useChainId } from "wagmi";
import { injected } from "wagmi/connectors";

// Import komponen buatan kita
import { Container } from "@/components/elements/container";
import { Button } from "@/components/elements/button";
import { WalletStatus } from "@/components/elements/wallet";
import { ContractInteraction } from "@/components/elements/form";

const SIMPLE_STORAGE_ABI = [
  {
    inputs: [],
    name: "getValue",
    outputs: [{ type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "_value", type: "uint256" }],
    name: "setValue",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const;

const CONTRACT_ADDRESS = "0x1e4944c2755f3438af5fe1aa77f9f4518316365c";

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect, isPending: isConnecting } = useConnect();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const [inputValue, setInputValue] = useState("");

  const { data: value, isLoading: isReading, refetch } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: SIMPLE_STORAGE_ABI,
    functionName: "getValue",
  });

  const { writeContract, isPending: isWriting } = useWriteContract();

  return (
    <Container name="Arnold Darmawan" nim="241011450317">
      {!isConnected ? (
        <div className="mt-4">
          <p className="m-4 text-lg text-gray-300 font-light">Connect To Wallet</p>
          <Button 
            variant="connect" 
            onClick={() => connect({ connector: injected() })}
            isLoading={isConnecting}
          >
            Connect Wallet
          </Button>
        </div>
      ) : (
        <>
          <WalletStatus 
            address={address} 
            chainId={chainId} 
            onDisconnect={disconnect} 
          />
          <ContractInteraction 
            value={value}
            isReading={isReading}
            isWriting={isWriting}
            inputValue={inputValue}
            setInputValue={setInputValue}
            onRefresh={() => refetch()}
            onUpdate={() => {
              writeContract({
                address: CONTRACT_ADDRESS,
                abi: SIMPLE_STORAGE_ABI,
                functionName: "setValue",
                args: [BigInt(inputValue)],
              });
            }}
          />
        </>
      )}
    </Container>
  );
}