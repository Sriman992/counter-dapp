
const { ethers } = require("hardhat");

async function main() {
    const contractAddress = "0x4FA77F1009aEf342CAD3F1c7382EE9E1D10d8319";

    const Counter = await ethers.getContractFactory("Counter");

    const counter = Counter.attach(contractAddress);

    // Read initial value
    let count = await counter.count();
    console.log("Initial count:", count.toString());

    // Increment counter
    console.log("Incrementing counter...");
    const incrementTx = await counter.increment();
    await incrementTx.wait();

    count = await counter.count();
    console.log("Count after increment:", count.toString());

    // Decrement counter
    console.log("Decrementing counter...");
    const decrementTx = await counter.decrement();
    await decrementTx.wait();

    count = await counter.count();
    console.log("Count after decrement:", count.toString());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
