import { Link } from "react-router-dom";

function DashboardLayout({ children }) {

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-green-800 text-white p-5">

        <h1 className="text-3xl font-bold mb-10">
          MasjidOS
        </h1>

        <nav className="space-y-4">

          <Link to="/">
            <div className="bg-green-700 p-3 rounded-lg hover:bg-green-600">
              Dashboard
            </div>
          </Link>

          <Link to="/members">
            <div className="bg-green-700 p-3 rounded-lg hover:bg-green-600">
              Members
            </div>
          </Link>

          <Link to="/students">
            <div className="bg-green-700 p-3 rounded-lg hover:bg-green-600">
              Students
            </div>
          </Link>

          <Link to="/families">
            <div className="bg-green-700 p-3 rounded-lg hover:bg-green-600">
              Families
            </div>
          </Link>

        </nav>

      </aside>

      {/* MAIN */}
      <main className="flex-1 p-8">

        <div className="bg-white rounded-xl shadow-md p-5 mb-8 flex justify-between items-center">

          <h2 className="text-2xl font-bold text-green-700">
            Dashboard
          </h2>

          <div className="font-semibold">
            Durriya Sheriff
          </div>

        </div>

        {children}

      </main>

    </div>
  );
}

export default DashboardLayout;