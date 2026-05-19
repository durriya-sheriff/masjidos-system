import { useEffect, useState } from "react";

import MemberForm from "../../components/MemberForm";
import MemberList from "../../components/MemberList";

import { getMembers } from "../../api/memberApi";

function AddMember() {

  const [members, setMembers] = useState([]);

  const [editingMember, setEditingMember] =
    useState(null);

  const loadMembers = async () => {

    try {

      const res = await getMembers();

      setMembers(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    const fetchData = async () => {
      await loadMembers();
    };

    fetchData();

  }, []);

  const handleEdit = (member) => {
    setEditingMember(member);
  };

  return (
    <div className="max-w-5xl mx-auto p-5">

      <MemberForm
        onSuccess={loadMembers}
        editingMember={editingMember}
      />

      <MemberList
        members={members}
        refreshMembers={loadMembers}
        onEdit={handleEdit}
      />

    </div>
  );
}

export default AddMember;
