import { useConnection, useWallet } from "@solana/wallet-adapter-react"

//hooks in react
//the wallet provider provides this use wallet and now we can access the
//user details
//The useWallet hook provies the wallet variable inside the Airdrop component
// because i wrapped the Airdrop component inside the WalletProvider
export function Airdrop(){
    const wallet = useWallet();
    const {connection} = useConnection();
    async function sendAirdropToUser(){
        const amount = document.getElementById("publicKey").value
        await connection.requestAirdrop(wallet.publicKey,amount*1000000000)
        alert("airdropped sol")
    }
    return <div>
        <input id="publicKey" type="text" placeholder="Amount"></input>
        <button onClick={sendAirdropToUser}>Send Airdrop</button>
    </div>
}
