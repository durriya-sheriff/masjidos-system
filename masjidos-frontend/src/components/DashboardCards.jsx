import {
  FaUsers,
  FaUserGraduate,
  FaHome,
  FaMosque
} from "react-icons/fa";

function DashboardCards() {

  const cards = [
    {
      title: "Total Members",
      count: 120,
      icon: <FaUsers />,
      color: "bg-green-600"
    },
    {
      title: "Total Students",
      count: 80,
      icon: <FaUserGraduate />,
      color: "bg-blue-600"
    },
    {
      title: "Families",
      count: 45,
      icon: <FaHome />,
      color: "bg-yellow-500"
    },
    {
      title: "Mosques",
      count: 10,
      icon: <FaMosque />,
      color: "bg-purple-600"
    }
  ];

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

      {cards.map((card, index) => (

        <div
          key={index}
          className={`${card.color} text-white rounded-2xl p-6 shadow-lg hover:scale-105 transition`}
        >

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-lg font-semibold">
                {card.title}
              </h2>

              <p className="text-3xl font-bold mt-2">
                {card.count}
              </p>

            </div>

            <div className="text-5xl opacity-80">
              {card.icon}
            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default DashboardCards;
