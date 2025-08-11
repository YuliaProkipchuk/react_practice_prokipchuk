import React from 'react';
import UserTab from './UserTab';

function UsersTabs({ selectedUser, users, setSelectedUser }) {
  return (
    <p className="panel-tabs has-text-weight-bold">
      <UserTab
        isActive={selectedUser === 0}
        handleSelectUser={() => setSelectedUser(0)}
        label="All"
        data="FilterAllUsers"
      />
      {users.map(user => (
        <UserTab
          key={user.id}
          label={user.name}
          isActive={user.id === selectedUser}
          handleSelectUser={() => setSelectedUser(user.id)}
          data="FilterUser"
        />
      ))}
    </p>
  );
}

export default UsersTabs;
