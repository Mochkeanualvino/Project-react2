import { useState } from "react";

function Users({ users, setUsers, showToast }) {
  const [form, setForm] = useState({ name: "", email: "", city: "" });
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.city) return;

    if (editId) {
      setUsers(users.map(u => u.id === editId ? { ...form, id: editId, status: u.status } : u));
      setEditId(null);
      showToast("Data berhasil diperbarui!", "success");
    } else {
      setUsers([...users, { ...form, id: Date.now(), status: "Active" }]);
      showToast("User baru berhasil ditambahkan!", "success");
    }
    setForm({ name: "", email: "", city: "" });
  };

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
    showToast("Data berhasil dihapus!", "success");
  };

  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email, city: user.city });
    setEditId(user.id);
  };

  return (
    <div className="container-fluid p-0">
      <div className="row g-4">
        {/* Form Section */}
        <div className="col-lg-4">
          <div className="glass-card p-4">
            <h5 className="fw-bold mb-4">{editId ? "Update User" : "Add New User"}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="text-muted small fw-bold mb-2">FULL NAME</label>
                <input 
                  placeholder="e.g. John Doe" 
                  className="form-control"
                  style={{ outline: "none" }}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="text-muted small fw-bold mb-2">EMAIL ADDRESS</label>
                <input 
                  type="email"
                  placeholder="e.g. john@example.com" 
                  className="form-control"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="mb-4">
                <label className="text-muted small fw-bold mb-2">CITY</label>
                <input 
                  placeholder="e.g. Jakarta" 
                  className="form-control"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>

              <button className="btn-premium w-100 py-3">
                {editId ? "Update Account" : "Create Account"}
              </button>
              
              {editId && (
                <button 
                  type="button" 
                  className="btn btn-link w-100 text-muted mt-2" 
                  onClick={() => { setEditId(null); setForm({ name: "", email: "", city: "" }); }}
                >
                  Cancel Edit
                </button>
              )}
            </form>
          </div>
        </div>

        {/* Table Section */}
        <div className="col-lg-8">
          <div className="glass-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0">User Management</h5>
              <div className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                {users.length} Users Total
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr className="text-muted small">
                    <th className="border-0 pb-3">NAME</th>
                    <th className="border-0 pb-3">EMAIL</th>
                    <th className="border-0 pb-3">LOCATION</th>
                    <th className="border-0 pb-3">STATUS</th>
                    <th className="border-0 pb-3 text-end">ACTIONS</th>
                  </tr>
                </thead>
                <tbody style={{ borderTop: "1px solid var(--color-glass-border)" }}>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-5 text-muted italic">No users found. Start by adding one.</td>
                    </tr>
                  ) : (
                    users.map((u) => (
                      <tr key={u.id}>
                        <td className="py-3 fw-medium">{u.name}</td>
                        <td className="py-3">{u.email}</td>
                        <td className="py-3">{u.city}</td>
                        <td className="py-3">
                          <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25">
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3 text-end">
                          <button 
                            onClick={() => handleEdit(u)} 
                            className="btn btn-link text-info p-0 me-3"
                            title="Edit User"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                          </button>
                          <button 
                            onClick={() => handleDelete(u.id)} 
                            className="btn btn-link text-danger p-0"
                            title="Delete User"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Users;