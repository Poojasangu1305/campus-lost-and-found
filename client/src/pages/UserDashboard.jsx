import { useNavigate } from "react-router-dom";
import "../css/UserDashboard.css";

function UserDashboard(){

const navigate = useNavigate();

return(

<div className="dashboard-container">

<div className="dashboard-box">

<h2>User Dashboard</h2>

<button onClick={()=>navigate("/create-item")}>
Report Lost / Found Item
</button>

<button onClick={()=>navigate("/view-items")}>
View All Items
</button>

</div>

</div>

)

}

export default UserDashboard;