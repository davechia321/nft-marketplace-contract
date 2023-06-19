const { expect } = require("chai");
const { ethers } = require("hardhat");
const { saveFiles, fromBigNum, toBigNum } = require("./utils.js");

var owner, userWallet;
var NFTs = [];
var marketplace;

var isTest = false;

//mock
var testToken;
var wETH = { address: "0x034d5cA840f510ae64c8f6eCcF2bb324d2DaA771" };

describe("Create UserWallet", function () {
  it("Create account", async function () {
    [owner, userWallet] = await ethers.getSigners();
    const ownerBalance = await ethers.provider.getBalance(owner.address);
    const userBalance = await ethers.provider.getBalance(userWallet.address);
    console.log(owner.address, fromBigNum(ownerBalance), userWallet.address, fromBigNum(userBalance));
  });
});

describe("contract deployment", function () {
  it("marketplace contract deployment", async function () {
    const Factory = await ethers.getContractFactory("Marketplace");
    marketplace = await Factory.deploy(wETH.address);
    await marketplace.deployed();
    console.log("marketplace : ", marketplace.address)
  });

  it("nft contracts deployment", async function () {
    const Factory = await ethers.getContractFactory("NFT");
    for (var i = 0; i < 3; i++) {
      NFTs[i] = await Factory.deploy("NFT" + i, "NFT" + i);
      await NFTs[i].deployed();
      console.log("NFT", i, NFTs[i].address);
    }
  });

  describe('test contract deployment', function () {
    it("test token contract deployment", async function () {
      const Factory = await ethers.getContractFactory("Token");
      testToken = await Factory.connect(userWallet).deploy(toBigNum(1e10));
      await testToken.deployed();
      console.log("testToken", testToken.address);
    });
  })
});

if (isTest) {

  describe('marketplace test', function () {
    const createOrder = async (nftContract, tokenId, price) => {
      // approve nft to marketplace
      var tx = await nftContract.approve(marketplace.address, tokenId);
      await tx.wait();

      // create order
      var tx = await marketplace.createOrder(
        nftContract.address,
        owner.address,
        tokenId,
        testToken.address,
        price,
        "10000000000000"
      )
      var res = await tx.wait();
      for (const event of res.events) {
        if (event.event == "OrderCreated") return event.args;
      }
    }

    it("nft mint test", async function () {
      for (var i = 0; i < 3; i++) {
        var tx = await NFTs[0].mint("test");
        await tx.wait();
      }
    });
    it("create onsale test", async function () {
      var res = await createOrder(NFTs[0], 0, toBigNum(10));
      // console.log(res);
    });
    it("cancel onsale test", async function () {
      var tx = await marketplace.cancelOrder(
        NFTs[0].address,
        "0"
      )
      await tx.wait();
    });
    it("create bid test", async function () {
      // create order and approve token
      await createOrder(NFTs[0], "0", toBigNum(10));
      var tx = await testToken.approve(marketplace.address, toBigNum("10000000000000"));
      await tx.wait();
      // place bid
      var tx = await marketplace.connect(userWallet).placeBid(NFTs[0].address, "0", toBigNum(10), "10000000000000");
      await tx.wait();
    });
    it("cancel bid test", async function () {
      var tx = await marketplace.connect(userWallet).cancelBid(NFTs[0].address, "0");
      await tx.wait();
    });
    it("accept bid test", async function () {
      // create bid
      var tx = await marketplace.connect(userWallet).placeBid(NFTs[0].address, "0", toBigNum(10), "10000000000000");
      await tx.wait();
      // accept bid
      var tx = await marketplace.acceptBid(NFTs[0].address, "0", toBigNum(10));
      await tx.wait();
    });
    it("buy test", async function () {
      await createOrder(NFTs[0], 1, toBigNum(10));

      var tx = await marketplace.connect(userWallet).executeOrder(NFTs[0].address, "1", toBigNum(10));
      await tx.wait();
    });
  })
}

if (!isTest) {
  describe("Save contracts", function () {
    it("save bytecode", async function () {
      const bytecode = {
        NFT: artifacts.readArtifactSync("NFT").bytecode,
      };
      await saveFiles(
        "bytecode.json",
        JSON.stringify(bytecode, undefined, 4)
      );
    });

    it("save abis", async function () {
      const abis = {
        NFT: artifacts.readArtifactSync("NFT").abi,
        Marketplace: artifacts.readArtifactSync("Marketplace").abi,
        ERC20: artifacts.readArtifactSync("ERC20").abi,
      };
      await saveFiles("abis.json", JSON.stringify(abis, undefined, 4));
    });

    it("save addresses", async function () {
      const addresses = {
        Marketplace: marketplace.address,
        WETH: wETH.address,
      };
      await saveFiles(
        "addresses.json",
        JSON.stringify(addresses, undefined, 4)
      );
    });
  });
}