require("@nomicfoundation/hardhat-toolbox");
require("@chainlink/env-enc").config()
require("./task/deploy_fundme")

const SEPOLIA_URL = process.env.SEPOLIA_URL
const PRIVATE_KEY = process.env.PRIVATE_KEY
const API_KEY = process.env.API_KEY
const PRIVATE_KEY1 = process.env.PRIVATE_KEY1

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks:{
    sepolia:{
      url: SEPOLIA_URL,
      accounts: [PRIVATE_KEY,PRIVATE_KEY1],
      timeout: 60000,
      chainId: 11155111
    }
  },
  etherscan:{
    apiKey: {
      sepolia: API_KEY
    }
  }
};
