import DashboardCards from "../components/DashboardCards";

function Dashboard() {

  return (

    <div>

      <h1 className="text-4xl font-bold text-green-700 mb-8">
        Welcome to MasjidOS Dashboard
      </h1>

      <DashboardCards />

    </div>
  );
}

export default Dashboard;