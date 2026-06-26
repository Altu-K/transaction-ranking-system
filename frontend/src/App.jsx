import TransactionForm from "./components/TransactionForm";
import UserSummary from "./components/UserSummary";
import Leaderboard from "./components/Leaderboard";

import "./App.css";

function App(){

    return(

        <div className="container">

            <h1>Transaction Ranking System</h1>

            <TransactionForm/>

            <UserSummary/>

            <Leaderboard/>

        </div>

    );

}

export default App;