"use client";

import { useState } from "react";
import { prepareContractCall, getContract, defineChain } from "thirdweb";
import { useSendTransaction } from "thirdweb/react";
import { useActiveAccount } from "thirdweb/react"; // optional for wallet status
import { client } from "../client";

// Replace with your deployed contract address and chain
const CONTRACT_ADDRESS = "0x52573FDC1af65AB4d09C9fEe193E9775e1676FE2";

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
        address: CONTRACT_ADDRESS,
      });

      const transaction = prepareContractCall({
        contract,
        method: "function createTask(string _title, string _desc, uint256 _reward)",
        params: [title, desc, BigInt(reward)],
      });

      await sendTransaction(transaction);
      setTitle("");
      setDesc("");
      setReward("");
    } catch (err) {
      console.error("❌ Error creating task:", err);
      alert("Transaction failed. Check console for details.");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-6 mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">🧾 Create New Task</h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full mb-3 p-2 border rounded-lg"
      />

      <textarea
        placeholder="Task Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="w-full mb-3 p-2 border rounded-lg"
      />

      <input
        type="number"
        placeholder="Reward (in tokens)"
        value={reward}
        onChange={(e) => setReward(e.target.value)}
        className="w-full mb-4 p-2 border rounded-lg"
      />

      <button
        onClick={handleCreateTask}
        disabled={isPending}
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
      >
        {isPending ? "Creating..." : "Create Task"}
      </button>
    </div>
  );
}
