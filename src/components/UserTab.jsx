import React from 'react';

function UserTab({ isActive, handleSelectUser, label, data }) {
  return (
    <a
      data-cy={data}
      href="#/"
      className={`${isActive ? 'is-active' : ''}`}
      onClick={handleSelectUser}
    >
      {label}
    </a>
  );
}

export default UserTab;
