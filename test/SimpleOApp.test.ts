import {loadFixture} from '@nomicfoundation/hardhat-toolbox-viem/network-helpers';
import {expect} from 'chai'
import hre from 'hardhat';
import {padHex} from 'viem';

// Constant representing a mock Endpoint ID for testing purposes
const eidA = 1;
const eidB = 2;

describe('SimpleOApp Test', function () {
  async function deploy() {
    const [, ownerA, ownerB] = await hre.viem.getWalletClients();

    const endpointA = await hre.viem.deployContract('EndpointV2Mock', [eidA]);
    const endpointB = await hre.viem.deployContract('EndpointV2Mock', [eidB]);

    const myOAppA = await hre.viem.deployContract('SimpleOApp', [endpointA.address, ownerA.account.address]);
    const myOAppB = await hre.viem.deployContract('SimpleOApp', [endpointB.address, ownerB.account.address]);

    await endpointA.write.setDestLzEndpoint([myOAppB.address, endpointB.address]);
    await endpointB.write.setDestLzEndpoint([myOAppA.address, endpointA.address]);

    await myOAppA.write.setPeer([eidB, padHex(myOAppB.address, {size: 32})], {account: ownerA.account.address});
    await myOAppB.write.setPeer([eidA, padHex(myOAppA.address, {size: 32})], {account: ownerB.account.address});

    return {
      endpointA,
      endpointB,
      myOAppA,
      myOAppB,
    };
  }

  it('should send a message to another OApp', async function () {
    const {myOAppA, myOAppB} = await loadFixture(deploy);

    expect(await myOAppA.read.data()).to.be.equal('Nothing received yet.');
    expect(await myOAppB.read.data()).to.be.equal('Nothing received yet.');

    const {Options} = await import('@layerzerolabs/lz-v2-utilities');
    const options = Options.newOptions().addExecutorLzReceiveOption(200000, 0).toHex().toString() as `0x${string}`;

    const {nativeFee} = await myOAppA.read.quote([eidB, 'Test message.', options, false]);

    const transaction = myOAppA.write.send([eidB, 'Test message.', options], {value: nativeFee});
    await expect(transaction).to.be.fulfilled;

    expect(await myOAppA.read.data()).to.equal('Nothing received yet.')
    expect(await myOAppB.read.data()).to.equal('Test message.')
  });
});
