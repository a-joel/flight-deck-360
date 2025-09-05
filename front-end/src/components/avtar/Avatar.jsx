// components/Avatar.js
import React from 'react';
import './Avatar.css';

const Avatar = ({ name, size = 40, onClick }) => {
  if (!name) return null;

  // Get initials (first letter of first and last name)
  const getInitials = () => {
    const names = name.trim().split(' ');
    const first = names[0]?.[0]?.toUpperCase() || '?';
    const last = names.length > 1 ? names[names.length - 1][0].toUpperCase() : '';
    return last ? first + last : first;
  };

  const initials = getInitials();

  // Generate a color based on name (consistent per user)
  const getColor = () => {
    const colors = [
      '#FF5733', '#33FF57', '#3357FF', '#F3FF33', '#FF33F3',
      '#33FFF3', '#FF8C33', '#8C33FF', '#33FF8C', '#FF338C'
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colors.length;
    return colors[index];
  };

  const style = {
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    backgroundColor: getColor(),
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: `${size * 0.45}px`,
    fontWeight: '600',
    cursor: onClick ? 'pointer' : 'default',
    textTransform: 'uppercase',
    userSelect: 'none'
  };

  return (
    <div className="avatar" style={style} onClick={onClick}>
      {initials}
    </div>
  );
};

export default Avatar;