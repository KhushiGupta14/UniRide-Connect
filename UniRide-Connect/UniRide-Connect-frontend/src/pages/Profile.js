
import React,{useEffect,useState} from 'react';
import api from '../services/api';

function Profile(){
  const [user,setUser]=useState({});

  const load=async()=>{
    const res=await api.get('/users/me');
    setUser(res.data);
  }

  const update=async()=>{
    await api.put('/users/me',user);
    alert('Updated');
  }

  useEffect(()=>{load();},[]);

  return (
  <div className="profile-page">

    <h2 className="page-title">My Profile</h2>

    <div className="profile-card">

      <div className="profile-field">
        <label>Name</label>
        <input
          value={user.name || ''}
          onChange={e => setUser({ ...user, name: e.target.value })}
        />
      </div>

      <div className="profile-field">
        <label>Email</label>
        <input
          value={user.email || ''}
          disabled
          className="disabled-input"
        />
      </div>

      <button className="primary-btn" onClick={update}>
        Update Profile
      </button>

    </div>

  </div>
);
}
export default Profile;
