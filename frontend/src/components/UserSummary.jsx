import { useState } from "react";
import api from "../services/api";

function UserSummary(){

    const [userId,setUserId]=useState("");

    const [summary,setSummary]=useState(null);

    const getSummary=async()=>{

        try{

            const response=await api.get(`summary/${userId}/`);

            setSummary(response.data);

        }

        catch(error){

            alert("User Not Found");

        }

    }

    return(

        <div className="card">

            <h2>User Summary</h2>

            <input
            type="number"
            placeholder="User ID"
            value={userId}
            onChange={(e)=>setUserId(e.target.value)}
            />

            <button onClick={getSummary}>
                Get Summary
            </button>

            {
                summary && (

                    <div>

                        <p>Total Transactions : {summary.total_transactions}</p>

                        <p>Total Amount : {summary.total_amount}</p>

                        <p>Average Amount : {summary.average_amount}</p>

                    </div>

                )
            }

        </div>

    );

}

export default UserSummary;