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
      {/* <a
        data-cy="FilterAllUsers"
        href="#/"
        className={`${selectedUser === 0 ? 'is-active' : ''}`}
        onClick={() => setSelectedUser(0)}
      >
        All
      </a>
      {users.map(user => (
        <a
          key={user.id}
          data-cy="FilterUser"
          href={`#/${user.id}`}
          className={`${user.id === selectedUser ? 'is-active' : ''}`}
          onClick={() => setSelectedUser(user.id)}
        >
          {user.name}
        </a>
      ))} */}
    </p>
  );
}

export default UsersTabs;
