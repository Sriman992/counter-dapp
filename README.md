# Counter DApp

A decentralized counter application built using Solidity, Ethereum, Hardhat, React, and Ethers.js. Users can connect their MetaMask wallet and interact with a smart contract deployed on the Ethereum Sepolia testnet.

## Features

- Connect an Ethereum wallet using MetaMask.
- Increment the counter through an on-chain transaction.
- Decrement the counter with smart contract validation.
- Reset the counter to zero.
- Display the current counter value.
- View transaction details on Etherscan.
- Handle wallet connection and transaction errors.

## Technology Stack

| Technology | Purpose |
|---|---|
| Solidity 0.8.28 | Smart contract development |
| Ethereum Sepolia | Blockchain test network |
| Hardhat 2 | Development, compilation and testing |
| React | Frontend development |
| Vite | Frontend development server |
| Ethers.js 6 | Smart contract interaction |
| MetaMask | Wallet integration |
| JavaScript | Application logic |

## Project Structure

```text
counter-dapp/
├── contracts/
│   └── Counter.sol
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   │   ├── contract.js
│   │   │   └── Counter.abi.json
│   │   ├── hooks/
│   │   │   ├── useWallet.js
│   │   │   └── useCounter.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
├── scripts/
│   └── deploy.js
├── test/
│   └── Counter.js
├── hardhat.config.js
├── package.json
└── README.md
```

## Smart Contract

The `Counter.sol` contract maintains a publicly accessible counter with three operations:

- `increment()` – increases the counter by one.
- `decrement()` – decreases the counter by one, provided the value is greater than zero.
- `reset()` – resets the counter to zero.

The contract includes a validation condition to prevent the counter from going below zero.

## Deployed Contract

**Network:** Ethereum Sepolia Testnet

**Contract Address:**

`0x4FA77F1009aEf342CAD3F1c7382EE9E1D10d8319`

[View deployed contract on Sepolia Etherscan](https://sepolia.etherscan.io/address/0x4FA77F1009aEf342CAD3F1c7382EE9E1D10d8319)

## Getting Started

### Prerequisites

- Node.js and npm
- MetaMask browser extension
- Sepolia test ETH
- Git

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd counter-dapp
```

### 2. Install root dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
SEPOLIA_RPC_URL=YOUR_SEPOLIA_RPC_URL
PRIVATE_KEY=YOUR_TEST_WALLET_PRIVATE_KEY
```

Never commit your `.env` file or expose your private key.

### 4. Compile the smart contract

```bash
npx hardhat compile
```

### 5. Run automated tests

```bash
npx hardhat test
```

### 6. Deploy to Sepolia

```bash
npm run deploy:sepolia
```

### 7. Start the frontend

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Connect MetaMask using the Sepolia network to interact with the deployed contract.

## Testing

The Counter contract test suite covers:

- Initial counter value.
- Increment operation.
- Decrement operation.
- Reset operation.
- Prevention of decrementing below zero.

The project also includes Hardhat tests for the original sample Lock contract.

## Learning Outcomes

This project demonstrates practical experience with:

- Solidity smart contract development.
- Ethereum testnet deployment.
- Smart contract testing using Hardhat.
- Web3 integration using Ethers.js.
- MetaMask wallet connectivity.
- Blockchain transaction execution and confirmation.
- React-based decentralized application development.

## License

This project is licensed under the MIT License.