import '@nomicfoundation/hardhat-ethers';
import { ethers } from 'hardhat';
import { expect } from 'chai';

describe('HellowWorld', () => {
  it('should return hello world', async () => {
    // 1. setup
    // 2. deploy our contract
    // 3. call our functions to test

    const HelloWorld = await ethers.getContractFactory('HelloWorld');
    const hello = await HelloWorld.deploy();
    await hello.waitForDeployment();

    expect(await hello.getFunction('hello')()).to.equal('Hello, World');
  });
});
