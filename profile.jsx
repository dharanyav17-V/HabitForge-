import React from 'react';
import { getUser } from '../services/habitService';
import { useEffect, useState } from 'react';

const Profile = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    getUser().then(setUser);
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">{user.name}'s Profile</h1>
      <XPBar xp={user.xp} level={user.level} />
      <p>Premium: {user.isPremium ? 'yes':'no'}</p>
    </div>
  );
};

export default Profile;