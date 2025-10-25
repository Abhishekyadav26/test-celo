"use client";

import { useState } from "react";
import { prepareContractCall, getContract, defineChain } from "thirdweb";
import { useSendTransaction } from "thirdweb/react";
import { useActiveAccount } from "thirdweb/react"; // optional for wallet status
import { client } from "./client";
import { createWallet, inAppWallet } from "thirdweb/wallets";
import TaskManager from "./components/TaskManager";

// Replace with your deployed contract address and chain
const CONTRACT_ADDRESS = "0x52573FDC1af65AB4d09C9fEe193E9775e1676FE2";

const celoSepolia = defineChain({
  id: 11142220,
  name: "Celo Sepolia",
  rpc: "https://11142220.rpc.thirdweb.com/${03f092660bdbfc754d7653b01c86e7b9}",
  nativeCurrency: {
    name: "CELO",
    symbol: "CELO",
    decimals: 18,
  },
  blockExplorers: [
    {
      name: "Celo Sepolia Blockscout",
      url: "https://celo-sepolia.blockscout.com",
    },
  ],
  testnet: true,
});

const wallets = [
  createWallet("io.metamask"),
  createWallet("com.trustwallet.app"),
  createWallet("com.valoraapp"),
  inAppWallet({
    auth: {
      options: ["email", "google", "apple", "facebook"],
    },
  }),
];



export default function CreateTaskForm() {
  const account = useActiveAccount();
  const { mutate: sendTransaction, isPending } = useSendTransaction();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [reward, setReward] = useState("");

  const handleCreateTask = async () => {
    if (!account) {
      alert("Please connect your wallet first!");
      return;
    }

    try {
      const contract = getContract({
        client: client,
        chain: defineChain(11142220),
        address: "0x52573FDC1af65AB4d09C9fEe193E9775e1676FE2",
      });

      const transaction = prepareContractCall({
        contract,
        method: "function createTask(string _title, string _desc, uint256 _reward)",
        params: [title, desc, BigInt(reward)],
      });

      await sendTransaction(transaction);
      alert("✅ Task created successfully!");
      setTitle("");
      setDesc("");
      setReward("");
    } catch (err) {
      console.error("❌ Error creating task:", err);
      alert("Transaction failed. Check console for details.");
    }
  };

  return (
    <div className="mx-auto  rounded-2xl shadow p-6 mt-10">
      <TaskManager />
      <CreateTaskForm />
    </div>
  );
}
