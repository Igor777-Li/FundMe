const {task} = require("hardhat/config")

task("deploy_fundme").setAction(async(TASK_COMPILE_GET_REMAPPINGS,hre) => {
    const fundmeFactory = await ethers.getContractFactory("FundMe")
        console.log('contract deploying')
        //deploy contract
        const fundMeDeployed = await fundmeFactory.deploy(10);
        await fundMeDeployed.waitForDeployment();
        console.log(`ontract deployed,contract address is ${fundMeDeployed.target}...`)
    
        if(hre.network.config.chainId == 11155111 && process.env.API_KEY){
            await fundMeDeployed.deploymentTransaction().wait(5)
            console.log('waiting...')
    
            await verifyFundMe(fundMeDeployed.target, [10])
        }
        else{
            console.log('skip verification...')
        }
})

async function verifyFundMe(fundMeAddr, args) {
    
        await hre.run("verify:verify", {
            address: fundMeAddr,
            constructorArguments: args,
        });
} 

module.exports = {
    
}