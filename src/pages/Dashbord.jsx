import { useNavigate } from "react-router-dom";

function Dashboard(){

  const nav = useNavigate();

  return(
    <div style={{textAlign:"center"}}>
      <h2>Dashboard</h2>

      <br/>

      <button onClick={()=>nav("/register")}>
        Register Student
      </button>

      <br/><br/>

      <button onClick={()=>nav("/verify")}>
        Verify Student
      </button>
    </div>
  );
}

export default Dashboard;
