
# SendETH DApp

A simple decentralized application (DApp) that lets you:

- Connect your Ethereum wallet (MetaMask)
- View your account balance
- Send ETH to another wallet
- Cast a vote between two proposals on a deployed smart contract (Sepolia Testnet)

---

## What is this project about?

This is a **blockchain voting and payment app**.  
Think of it like online banking + online voting, but powered by **Ethereum blockchain technology** instead of a bank’s server.  

- When you connect your wallet, the app shows **your ETH balance** (like your account balance).  
- You can **send ETH** to someone else’s wallet (like making a transfer).  
- You can also **vote between two proposals**. These proposals are choices defined in a smart contract. For example:  
  - Proposal 1 might mean “Support Option A”  
  - Proposal 2 might mean “Support Option B”  

Your vote is recorded on the blockchain so that it’s **transparent, secure, and tamper-proof**.  

---

## ⚙️ Setup (Developers)

### 1. Clone this repo
```bash
git clone https://github.com/Caritajoe18/SendEth-dapp.git
cd SendEth-dapp
````

### 2. Install dependencies

```bash
npm install
```

### 3. Add environment variables

Create a `.env` file in the root of the project with:

```
VITE_CONTRACT_ADDRESS=0x35........
```

> ℹ️ `CONTRACT_ADDRESS` is the deployed voting contract on Sepolia testnet.
> ℹ️ `CONTRACT_ABI` defines what functions exist in the contract. In this case, only `vote(proposal)`.

### 4. Run the development server

```bash
npm run dev
```

Then open the link that Vite gives you, usually:

```
http://localhost:5173
```

---

## 🛠️ Features

* **Connect Wallet** → Connect your MetaMask wallet to the app.
* **Show Balance** → Displays your ETH balance in real time.
* **Send ETH** → Input a wallet address + amount and send ETH.
* **Vote** → Select between Proposal 1 or Proposal 2 and record your vote on the blockchain.


---

## Testing

1. Make sure MetaMask is installed in your browser.
2. Switch your wallet to **Sepolia Testnet**.
3. Request free Sepolia ETH from a faucet (search “Sepolia faucet”).
4. Open the DApp and test:

   * Connect your wallet
   * View your balance
   * Send some ETH to another test wallet
   * Cast a vote

