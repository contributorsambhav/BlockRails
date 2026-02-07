require("dotenv").config();
require("@nomicfoundation/hardhat-toolbox");

const { RPC_URL, PRIVATE_KEY, CHAIN_ID, SEPOLIA_RPC_URL } = process.env;

console.log("DEBUG RPC_URL:", RPC_URL);

module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200, // Lower if contract is too large
      },
    },
  },

  networks: {
    sonicTestnet: {
      url: RPC_URL || "",
      chainId: parseInt(CHAIN_ID || "0"),
      accounts: PRIVATE_KEY ? [`0x${PRIVATE_KEY}`] : [],
    },

    sepolia: {
      url: SEPOLIA_RPC_URL || "",
      chainId: 11155111, // Sepolia chain ID
      accounts: PRIVATE_KEY ? [`0x${PRIVATE_KEY}`] : [],
    },
  },
};
