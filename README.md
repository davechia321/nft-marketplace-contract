# NFT Marketplace Contract Repository
This repository contains the smart contract code and supporting files for an NFT (Non-Fungible Token) marketplace built using the Hardhat framework. The marketplace allows users to buy, sell, and trade NFTs securely and efficiently.

## Smart Contracts
The repository includes the following smart contracts:
- FeeManager.sol: This contract manages the fees associated with transactions on the marketplace. It handles the calculation and distribution of fees to the relevant parties, ensuring transparency and accountability.
- IMarketplace.sol: This is an interface contract that defines the required functions and events for the marketplace. Other contracts can implement this interface to interact with the marketplace contract.
- Marketplace.sol: This contract implements the core functionality of the NFT marketplace. It handles the listing, selling, buying, and transferring of NFTs. It also includes features such as auctions, bids, and escrow services to facilitate secure and fair transactions.
- NFTContract.sol: This contract represents the NFTs themselves. It defines the structure and behavior of the NFTs, including ownership, metadata, and token URI.

## Testing
The test folder contains tests written using the Hardhat testing framework. These tests ensure that the marketplace contracts function as intended and catch any potential bugs or vulnerabilities. Running the tests is an important step before deploying the marketplace to a live network.

## Scripts
The scripts folder includes various scripts that aid in deploying and maintaining the NFT marketplace. These scripts provide convenient commands to interact with the contracts during development and production environments

## Getting Started
To get started with the NFT marketplace, follow these steps:

-Clone this repository to your local machine.
-Install the necessary dependencies by running the following command in your terminal 
```sh 
npm install 
```
-Configure the deployment and network settings in the hardhat.config.js file to match your desired network (e.g., localhost, Ethereum mainnet, etc.).
-Compile the smart contracts by running:
```sh 
npx hardhat compile
```
-Run the tests to ensure everything is functioning correctly:
```sh 
npx hardhat test
```
-If all tests pass successfully, you can proceed with deploying the contracts to your chosen network using the available deployment scripts or by writing your custom deployment script.
-Once the contracts are deployed, you can interact with the marketplace using the provided script files or by building your own frontend application that interacts with the deployed contracts.


