import { defineChain, getContract } from "thirdweb";
import { useReadContract } from "thirdweb/react";
import { client } from "../client";

const contract = getContract({
  client: client,
  address: "0x52573FDC1af65AB4d09C9fEe193E9775e1676FE2",
  chain: defineChain(11142220),
});


export default function TaskManager() {
  const { data, isLoading } = useReadContract({
    contract,
    method: "function tasks(uint256) view returns (string title, string description, uint256 reward, address creator, address worker, string proof, bool completed, bool paid, uint256 createdAt, uint256 completedAt)",
    params: [0n],
  });

  if (isLoading) {
    return <div className="p-4">Loading task data...</div>;
  }

  if (!data) {
    return <div className="p-4">No task data available</div>;
  }

console.log(data);


  return (
    <div className="p-6 max-w-2xl mx-auto  rounded-xl shadow-md">
      <h2 className="text-2xl text-white font-bold mb-4">{data[0]}</h2>
      <h3 className="text-xl text-white font-bold mb-4">{data[1]}</h3>
      <h3 className="text-xl text-white font-bold mb-4">{data[2]}</h3>  
    </div>
  );
}



