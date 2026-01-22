import React from 'react';
import { IUser } from '../../store/features/userSlice/user.types';
import { highlightText } from '../../utils/highlightText';
import './UserCard.css';

interface UserCardProps {
  user: IUser;
  onEdit: (user: IUser) => void;
  onDelete: (userId: string) => void;
  searchQuery?: string;
}

export const UserCard = React.memo<UserCardProps>(({ user, onEdit, onDelete, searchQuery = '' }) => {
  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(user);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      onDelete(user.id);
    }
  };

  return (
    <div className="user-card">
      <div className="user-card__image-container">
        <img 
          src={user.picture} 
          alt={user.name}
          className="user-card__image"
          loading="lazy"
        />
        <div className="user-card__actions">
          <button 
            className="user-card__action-btn user-card__action-btn--edit"
            onClick={handleEdit}
            aria-label="Edit user"
            title="Edit user"
          >
            ✏️
          </button>
          <button 
            className="user-card__action-btn user-card__action-btn--delete"
            onClick={handleDelete}
            aria-label="Delete user"
            title="Delete user"
          >
            🗑️
          </button>
        </div>
      </div>
      <div className="user-card__content">
        <h3 className="user-card__name">
          {highlightText(user.name, searchQuery)}
        </h3>
        <p className="user-card__email">
          {highlightText(user.email, searchQuery)}
        </p>
      </div>
    </div>
  );
});

UserCard.displayName = 'UserCard';

