import React, { useEffect, useState } from "react";

export default function CRUD() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  const ApiUrl = "https://jsonplaceholder.typicode.com/users";

  useEffect(() => {
    fetch(ApiUrl)
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  const handleAdd = () => {
    if (!name.trim() || !email.trim()) {
      alert("Please fill all fields");
      return;
    }

    const newUser = { name, email };
    fetch(ApiUrl, {
      method: "POST",
      headers: { "content-Type": "application/json;charset=utf-8" },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        setUsers([...users, { ...data, id: Date.now() }]);
        setName("");
        setEmail("");
      })
      .catch((err) => console.log(err));
  };

  const handleDelete = (id) => {
    fetch(`${ApiUrl}/${id}`, { method: "DELETE" })
      .then(() => {
        const updated = users.filter((user) => user.id !== id);
        setUsers(updated);
      })
      .catch((err) => console.log(err));
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  };

  const handleUpdate = () => {
    if (!name.trim() || !email.trim()) {
      alert("Please fill all fields");
      return;
    }

    const updatedUser = { name, email };
    fetch(`${ApiUrl}/${editId}`, {
      method: "PUT",
      headers: { "content-Type": "application/json;charset=utf-8" },
      body: JSON.stringify(updatedUser),
    })
      .then((res) => res.json())
      .then((data) => {
        const updatedList = users.map((user) =>
          user.id === editId ? { ...user, ...data } : user,
        );

        setUsers(updatedList);
        setEditId(null);
        setName("");
        setEmail("");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h2 className="title">CRUD Operations</h2>
      <div className="form">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
        />

        {editId ? (
          <button onClick={handleUpdate} className="btn update-btn">
            Update
          </button>
        ) : (
          <button onClick={handleAdd} className="btn add-btn">
            Add
          </button>
        )}
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td className="actions">
                <button
                  onClick={() => handleEdit(user)}
                  className="btn edit-btn"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="btn delete-btn"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
