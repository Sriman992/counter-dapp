
const { ethers } = require("hardhat");

async function main() {
    const [signer] = await ethers.getSigners();

    const network = await ethers.provider.getNetwork();
    const balance = await ethers.provider.getBalance(
        signer.address
    );

    console.log("Connected successfully!");
    console.log("Network:", network.name);
    console.log("Chain ID:", network.chainId.toString());
    console.log("Wallet:", signer.address);
    console.log(
        "Balance:",
        ethers.formatEther(balance),
        "Sepolia ETH"
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
