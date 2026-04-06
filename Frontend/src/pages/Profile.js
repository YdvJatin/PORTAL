import React, { useEffect, useState } from 'react';

const Profile = () => {
  const [profile, setProfile] = useState({});
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch('http://localhost:5000/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProfile(data.profile || {});
    };
    fetchProfile();
  }, [token]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const res = await fetch('http://localhost:5000/api/users/profile', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    alert('Profile updated');
  };

  return (
    <div className="max-w-md mx-auto bg-surface p-6 rounded">
      <h2 className="text-2xl mb-4">Profile</h2>
      <form onSubmit={handleUpdate}>
        <textarea
          name="bio"
          placeholder="Bio"
          className="w-full p-2 mb-4 bg-darkbg border border-border rounded"
          defaultValue={profile.bio}
        />
        <input
          name="skills"
          placeholder="Skills (comma separated)"
          className="w-full p-2 mb-4 bg-darkbg border border-border rounded"
          defaultValue={profile.skills?.join(', ')}
        />
        <textarea
          name="experience"
          placeholder="Experience"
          className="w-full p-2 mb-4 bg-darkbg border border-border rounded"
          defaultValue={profile.experience}
        />
        <input
          name="company"
          placeholder="Company"
          className="w-full p-2 mb-4 bg-darkbg border border-border rounded"
          defaultValue={profile.company}
        />
        <input
          name="location"
          placeholder="Location"
          className="w-full p-2 mb-4 bg-darkbg border border-border rounded"
          defaultValue={profile.location}
        />
        <input
          type="file"
          name="resume"
          className="w-full p-2 mb-4 bg-darkbg border border-border rounded"
        />
        <input
          type="file"
          name="profilePicture"
          className="w-full p-2 mb-4 bg-darkbg border border-border rounded"
        />
        <button type="submit" className="w-full bg-primary text-textprimary p-2 rounded hover:bg-focus">Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;