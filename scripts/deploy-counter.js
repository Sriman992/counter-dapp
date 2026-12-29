
const { ethers } = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners();

    console.log("Deploying Counter contract...");
    console.log("Deployer:", deployer.address);

    const Counter = await ethers.getContractFactory("Counter");

    const counter = await Counter.deploy();

    await counter.waitForDeployment();

    const contractAddress = await counter.getAddress();

    console.log("Counter deployed successfully!");
    console.log("Contract address:", contractAddress);
    console.log("Transaction hash:", counter.deploymentTransaction().hash);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
