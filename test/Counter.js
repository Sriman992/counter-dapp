
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Counter Contract", function () {
    let counter;

    beforeEach(async function () {
        const Counter = await ethers.getContractFactory("Counter");
        counter = await Counter.deploy();
        await counter.waitForDeployment();
    });

    it("Should initialize count to zero", async function () {
        expect(await counter.count()).to.equal(0n);
    });

    it("Should increment the counter", async function () {
        await counter.increment();
        expect(await counter.count()).to.equal(1n);
    });

    it("Should decrement the counter", async function () {
        await counter.increment();
        await counter.decrement();

        expect(await counter.count()).to.equal(0n);
    });

    it("Should reset the counter", async function () {
        await counter.increment();
        await counter.increment();
        await counter.reset();

        expect(await counter.count()).to.equal(0n);
    });

    it("Should prevent decrementing below zero", async function () {
        await expect(
            counter.decrement()
        ).to.be.revertedWith("Counter cannot go below zero");
    });
});
