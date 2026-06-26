import { useState } from "react";
import api from "../services/api";

function TransactionForm() {

    const [user, setUser] = useState("");
    const [amount, setAmount] = useState("");
    const [requestId, setRequestId] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try{

            const response = await api.post("transaction/",{
                user:user,
                amount:amount,
                request_id:requestId
            });

            alert("Transaction Added");

            console.log(response.data);

            setUser("");
            setAmount("");
            setRequestId("");

        }

        catch(error){

            console.log(error.response);

            alert("Error adding transaction");

        }

    }

    return(

        <div className="card">

            <h2>Create Transaction</h2>

            <form onSubmit={handleSubmit}>

                <input
                type="number"
                placeholder="User ID"
                value={user}
                onChange={(e)=>setUser(e.target.value)}
                />

                <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e)=>setAmount(e.target.value)}
                />

                <input
                type="text"
                placeholder="Request ID"
                value={requestId}
                onChange={(e)=>setRequestId(e.target.value)}
                />

                <button type="submit">
                    Submit
                </button>

            </form>

        </div>

    );

}

export default TransactionForm;