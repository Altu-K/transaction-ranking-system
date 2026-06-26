import { useEffect,useState } from "react";

import api from "../services/api";

function Leaderboard(){

    const [users,setUsers]=useState([]);

    useEffect(()=>{

        loadRanking();

    },[]);

    const loadRanking=async()=>{

        const response=await api.get("ranking/");

        setUsers(response.data);

    }

    return(

        <div className="card">

            <h2>Leaderboard</h2>

            <table>

                <thead>

                    <tr>

                        <th>Rank</th>

                        <th>User</th>

                        <th>Transactions</th>

                        <th>Total Amount</th>

                        <th>Score</th>

                    </tr>

                </thead>

                <tbody>

                {

                    users.map((user)=>(

                        <tr key={user.user_id}>

                            <td>{user.rank}</td>

                            <td>{user.username}</td>

                            <td>{user.total_transactions}</td>

                            <td>{user.total_amount}</td>

                            <td>{user.score}</td>

                        </tr>

                    ))

                }

                </tbody>

            </table>

        </div>

    );

}

export default Leaderboard;