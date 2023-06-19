require("dotenv").config();
require("@nomiclabs/hardhat-waffle");
require("@nomiclabs/hardhat-etherscan");
// require("./tasks");
// This is a sample Hardhat task. To learn how to create your own go to
// https://hardhat.org/guides/create-task.html
task("accounts", "Prints the list of accounts", async (taskArgs, hre) => {
    const accounts = await ethers.getSigners();

    for (const account of accounts) {
        console.log(account.address);
    }
});

// You need to export an object to set up your config
// Go to https://hardhat.org/config/ to learn more

/**
 * @type import('hardhat/config').HardhatUserConfig
 */
module.exports = {
    networks: {
        localhost: {
            url: "http://127.0.0.1:8545",
        },
        ganache: {
            url: "http://127.0.0.1:7545",
        },
        fantom_test: {
            url: "https://rpc.testnet.fantom.network",
            accounts: [process.env.PRIVATEKEY, process.env.PRIVATEKEY1],
        },
        ethereum: {
            url: "https://mainnet.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161",
            accounts: [process.env.PRIVATEKEY, process.env.PRIVATEKEY1],
        },
        bsc: {
            url: "https://bsc-dataseed1.ninicoin.io/",
            accounts: [process.env.PRIVATEKEY, process.env.PRIVATEKEY1],
        },
        matic: {
            url: "https://rpc-mainnet.matic.quiknode.pro",
            accounts: [process.env.PRIVATEKEY, process.env.PRIVATEKEY1],
        },
        fantom: {
            url: "https://rpc.ftm.tools/",
            accounts: [process.env.PRIVATEKEY, process.env.PRIVATEKEY1],
        },
        btc: {
            url: "https://rpc.bitcoinevm.co",
            accounts: [process.env.PRIVATEKEY, process.env.PRIVATEKEY1],
        },
        arbitrum_test: {
            url: "https://arbitrum-goerli.publicnode.com",
            accounts: [process.env.PRIVATEKEY, process.env.PRIVATEKEY1],
        }
    },
    etherscan: {
        // Your API key for Etherscan
        // Obtain one at https://etherscan.io/
        apiKey: "CGPDXGVTQXTQVQV4JZ9CTTXUE21IXAGKVB",
        additionalNetworks: {
            bsc: "CGPDXGVTQXTQVQV4JZ9CTTXUE21IXAGKVB",
            fantom: "CGPDXGVTQXTQVQV4JZ9CTTXUE21IXAGKVB",
        }
    },
    solidity: {
        compilers: [
            {
                version: "0.6.12",
                settings: {
                    optimizer: {
                        enabled: true,
                        runs: 200,
                    },
                },
            },
            {
                version: "0.8.4",
                settings: {
                    optimizer: {
                        enabled: true,
                        runs: 200,
                    },
                },
            },
        ],
    },
    mocha: {
        timeout: 200000,
    },
};
