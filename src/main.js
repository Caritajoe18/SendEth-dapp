import { ethers } from "ethers";

// contract info
const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || "0x35cd167FA931C6c5E07AbB2621846FC35D54baD6"; //project stake contract

const CONTRACT_ABI = [
    "function vote(uint proposal) external",
    "function giveRightToVote(address voter) external",
    "function delegate(address to) external",
    "function winningProposal() public view returns (uint)",
    "function winnerName() external view returns (string memory)",
    "function proposals(uint) public view returns (string memory name, uint voteCount)",
    "function chairperson() public view returns (address)",
    "function voters(address) public view returns (uint weight, bool voted, address delegate, uint vote)"
];
// Global variables for Ethereum provider (MetaMask) and signer (active account)
let provider, signer;

// Sepolia chain info
const SEPOLIA_PARAMS = {
    chainId: "0xaa36a7", // 11155111 in hex
    chainName: "Sepolia Test Network",
    nativeCurrency: {
        name: "SepoliaETH",
        symbol: "ETH",
        decimals: 18,
    },
    rpcUrls: ["https://rpc.sepolia.org"], // public RPC
    blockExplorerUrls: ["https://sepolia.etherscan.io/"],
};

// connect wallet:
// Checks if MetaMask is installed
//  Requests account access
//  Gets signer (user’s active account)
//  Fetches and displays account address + balance
document.getElementById("connectButton").onclick = async () => {
    if (!window.ethereum) {
        alert("MetaMask not found!");
        return;
    }

    try {
        // 1. Request to switch to Sepolia (or add it if not present)
        await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: SEPOLIA_PARAMS.chainId }],
        });
    } catch (switchError) {
        // If the chain is not added (code 4902), add it
        if (switchError.code === 4902) {
            try {
                await window.ethereum.request({
                    method: "wallet_addEthereumChain",
                    params: [SEPOLIA_PARAMS],
                });
            } catch (addError) {
                // User rejected adding the chain
                alert("Failed to add Sepolia: " + addError.message);
                return;
            }
        } else if (switchError.code !== -32002) { // Ignore 'Request of type 'wallet_switchEthereumChain' is already pending'
            // User rejected switching the chain
            alert("Failed to switch to Sepolia: " + switchError.message);
            return;
        }
    }

    //  BrowserProvider talks to MetaMask
    provider = new ethers.BrowserProvider(window.ethereum);
    // Request wallet connection (opens MetaMask popup)
    await provider.send("eth_requestAccounts", []);

    // Check network
    const network = await provider.getNetwork();

    // network.chainId is a BigInt in ethers v6. Convert it to Number for comparison.
    const currentChainId = Number(network.chainId);

    if (currentChainId !== 11155111) { // Sepolia chainId
        alert(`Please switch to Sepolia Test Network in MetaMask! (Current ID: ${currentChainId})`);
        return;
    }


    // signer = connected wallet account (can sign transactions)
    signer = await provider.getSigner();

    // Display connected account
    const account = await signer.getAddress();
    document.getElementById("account").innerText = "Connected: " + account;

    const balance = await provider.getBalance(account);
    document.getElementById("balance").innerText =
        "Balance: " + ethers.formatEther(balance) + " ETH";
};

// send ETH
// Handle sending ETH transaction
//  Reads recipient address and amount from inputs
//  Sends transaction using signer
//  Displays transaction hash + confirmation
document.getElementById("sendButton").onclick = async () => {

    try {
        const to = document.getElementById("toAddress").value; // recipient 
        const amount = document.getElementById("amountEth").value; // amount in ETH

        // Send transaction
        const tx = await signer.sendTransaction({
            to,
            value: ethers.parseEther(amount), // Convert ETH string to wei
        });

        // Wait for confirmation
        document.getElementById("sendStatus").innerText =
            "Transaction sent: " + tx.hash;
        await tx.wait();
        document.getElementById("sendStatus").innerText =
            "Transaction confirmed!";
    } catch (err) {
        document.getElementById("sendStatus").innerText = "Error: " + err.message;
    }
};

// vote 1 targeting index 0 (the first proposal)
document.getElementById("vote1").onclick = async () => {
    await vote(0);
};

// vote 2
document.getElementById("vote2").onclick = async () => {
    await vote(1);
};



//  Vote function :
//  - Creates contract instance with signer
//  - Calls `vote(uint8)` function on contract
//  - Waits for confirmation and updates UI

async function vote(proposal) {
    try {
        const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
        const tx = await contract.vote(proposal); // pass integer, not string
        document.getElementById("voteStatus").innerText =
            "Voting... " + tx.hash;
        await tx.wait();
        document.getElementById("voteStatus").innerText = "Vote confirmed!";
    } catch (err) {
        document.getElementById("voteStatus").innerText = "Error: " + err.message;
    }
}
