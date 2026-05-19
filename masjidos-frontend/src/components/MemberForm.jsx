import { useEffect, useState } from "react";
import {
  addMember,
  updateMember
} from "../api/memberApi";

function MemberForm({
  onSuccess,
  editingMember
}) {

  const [form, setForm] = useState({
    mosque_id: 1,
    name: "",
    phone: "",
    address: "",
    nic: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {

    if (editingMember) {
      setForm(editingMember);
    }

  }, [editingMember]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {

    let newErrors = {};

    const phoneRegex = /^[0-9]{10,13}$/;

    if (!phoneRegex.test(form.phone)) {
      newErrors.phone =
        "Phone must contain only numbers (10-13 digits)";
    }

    const nicRegex = /^[0-9vV]+$/;

    if (!nicRegex.test(form.nic)) {
      newErrors.nic =
        "NIC can contain only numbers and V/v";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validate()) return;

    let res;

    if (editingMember) {

      res = await updateMember(
        editingMember.id,
        form
      );

      alert("Member updated successfully!");

    } else {

      res = await addMember(form);

      alert("Member added successfully!");
    }

    if (res.success) {

      setForm({
        mosque_id: 1,
        name: "",
        phone: "",
        address: "",
        nic: ""
      });

      setErrors({});

      onSuccess();
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md mx-auto">

      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">

        {editingMember
          ? "Edit Member"
          : "Add Member"}

      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-xl"
        />

        <div>

          <input
            type="text"
            name="phone"
            placeholder="Enter Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl"
          />

          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">
              {errors.phone}
            </p>
          )}

        </div>

        <input
          type="text"
          name="address"
          placeholder="Enter Address"
          value={form.address}
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-xl"
        />

        <div>

          <input
            type="text"
            name="nic"
            placeholder="Enter NIC"
            value={form.nic}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl"
          />

          {errors.nic && (
            <p className="text-red-500 text-sm mt-1">
              {errors.nic}
            </p>
          )}

        </div>

        <button
          type="submit"
          className="w-full bg-green-700 text-white p-3 rounded-xl hover:bg-green-800"
        >

          {editingMember
            ? "Update Member"
            : "Add Member"}

        </button>

      </form>

    </div>
  );
}

export default MemberForm;