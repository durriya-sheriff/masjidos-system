import { deleteMember } from "../api/memberApi";

import { FaEdit, FaTrash } from "react-icons/fa";

function MemberList({
  members,
  refreshMembers,
  onEdit
}) {

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this member?"
    );

    if (!confirmDelete) return;

    await deleteMember(id);

    alert("Member deleted successfully!");

    refreshMembers();
  };

  return (

    <div className="bg-white shadow-lg rounded-2xl p-6 mt-10">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-2xl font-bold text-green-700">
          Members List
        </h2>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse overflow-hidden rounded-xl">

          <thead>

            <tr className="bg-green-700 text-white">

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Phone
              </th>

              <th className="p-4 text-left">
                Address
              </th>

              <th className="p-4 text-left">
                NIC
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {members.length > 0 ? (

              members.map((member) => (

                <tr
                  key={member.id}
                  className="border-b hover:bg-gray-100 transition"
                >

                  <td className="p-4">
                    {member.name}
                  </td>

                  <td className="p-4">
                    {member.phone}
                  </td>

                  <td className="p-4">
                    {member.address}
                  </td>

                  <td className="p-4">
                    {member.nic}
                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() => onEdit(member)}
                        className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
                      >
                        <FaEdit />
                      </button>

                      <button
                        onClick={() => handleDelete(member.id)}
                        className="bg-red-500 text-white p-3 rounded-lg hover:bg-red-600 transition"
                      >
                        <FaTrash />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="5"
                  className="text-center p-6 text-gray-500"
                >
                  No members found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default MemberList;