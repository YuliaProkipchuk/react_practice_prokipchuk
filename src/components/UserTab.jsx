import React from 'react';

function UserTab({ isActive, handleSelectUser, label }) {
  return (
    <a
      data-cy="FilterAllUsers"
      href="#/"
      className={`${isActive ? 'is-active' : ''}`}
      onClick={handleSelectUser}
    >
      {label}
    </a>
  );
}

export default UserTab;
