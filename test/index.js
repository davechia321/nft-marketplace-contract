const { expect } = require("chai");
const bs58 = require("bs58");
const { ethers } = require("hardhat");
const { delay, fromBigNum, toBigNum, saveFiles, sign } = require("./utils.js");
var owner;
var userWallet;

var storeFront, NFTS=[];
var marketplace;

var isTest = false;

//mock
var testToken;
var wETH;

describe("Create UserWallet", function () {
  it("Create account", async function () {
    [owner, userWallet] = await ethers.getSigners();
    console.log(owner.address, userWallet.address);
  });
});

if (isTest) {
  describe('test', function () {
    it("nft contracts", async function () {
      const Factory = await ethers.getContractFactory("NFT");
      for (var i = 0; i < 10; i++) {
        NFTS[0] = await Factory.deploy("NFT" + i, "NFT" + i);
        await NFTS[0].deployed();
        console.log(NFTS[0].address)
      }
    });
  })
}

if (!isTest) {
  describe("deploy contract", function () {
    it("nft contracts", async function () {
      const Factory = await ethers.getContractFactory("NFT");
      NFTS[0] = await Factory.deploy("Picasso NFT", "pNFT");
      await NFTS[0].deployed();
    })
    it("marketplace contract", async function () {
      const Factory = await ethers.getContractFactory("Marketplace");
      marketplace = await Factory.deploy(wETH.address);
      await marketplace.deployed();
    });
  });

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
        TestToken: artifacts.readArtifactSync("ERC20").abi,
      };
      await saveFiles("abis.json", JSON.stringify(abis, undefined, 4));
    });

    it("save addresses", async function () {
      const addresses = {
        NFTS: NFTS[0].address,
        Marketplace: marketplace.address,
        TestToken: testToken.address,
        WETH: wETH.address,
      };
      await saveFiles(
        "addresses.json",
        JSON.stringify(addresses, undefined, 4)
      );
    });
  });
}