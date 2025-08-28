import { useState } from "react";

const ProfileDropdown = ({ authUser, onSave }) => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    fullName: authUser?.fullName || "",
    email: authUser?.email || "",
    bio: authUser?.bio || "",
    password: ""
  });
  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSave(form);
    setEditing(false);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        className="w-9 rounded-full focus:outline-none"
        onClick={() => setOpen((o) => !o)}
        title="Profile"
      >
        <img src={authUser?.profilePic} alt="User Avatar" className="w-9 h-9 rounded-full" />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-72 bg-base-100 border border-base-300 rounded-lg shadow-lg z-50 p-4 animate-fade-in">
          <div className="flex flex-col items-center mb-3">
            <img src={authUser?.profilePic} alt="User Avatar" className="w-16 h-16 rounded-full mb-2" />
            <div className="font-bold text-lg">{authUser?.fullName}</div>
            <div className="text-xs opacity-70">{authUser?.email}</div>
          </div>
          {editing ? (
            <form onSubmit={handleSave} className="space-y-2">
              <input
                className="input input-bordered w-full"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                required
              />
              <input
                className="input input-bordered w-full"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                type="email"
                required
              />
              <textarea
                className="textarea textarea-bordered w-full"
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Bio"
              />
              <input
                className="input input-bordered w-full"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="New Password (optional)"
                type="password"
              />
              <div className="flex gap-2 justify-end">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  Save
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="my-2 text-sm opacity-80">{authUser?.bio}</div>
              <button className="btn btn-outline btn-sm w-full" onClick={() => setEditing(true)}>
                Edit Profile
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
