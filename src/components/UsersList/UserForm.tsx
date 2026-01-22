import React, { useState, useEffect } from 'react';
import { IUser } from '../../store/features/userSlice/user.types';
import './UserForm.css';

interface UserFormProps {
  user?: IUser | null;
  onSubmit: (user: Omit<IUser, 'id'>) => void;
  onCancel: () => void;
}

export const UserForm: React.FC<UserFormProps> = ({ user, onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [picture, setPicture] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setPicture(user.picture);
    } else {
      setName('');
      setEmail('');
      setPicture('');
    }
    setErrors({});
  }, [user]);

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!picture.trim()) {
      newErrors.picture = 'Picture URL is required';
    } else if (!/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(picture)) {
      newErrors.picture = 'Invalid image URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ name: name.trim(), email: email.trim(), picture: picture.trim() });
    }
  };

  return (
    <div className="user-form-overlay" onClick={onCancel}>
      <div className="user-form-container" onClick={(e) => e.stopPropagation()}>
        <div className="user-form-header">
          <h2>{user ? 'Edit User' : 'Add New User'}</h2>
          <button className="user-form-close" onClick={onCancel} aria-label="Close">
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="user-form">
          <div className="user-form-field">
            <label htmlFor="name">Name *</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter user name"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="user-form-field">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="user-form-field">
            <label htmlFor="picture">Picture URL *</label>
            <input
              id="picture"
              type="url"
              value={picture}
              onChange={(e) => setPicture(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className={errors.picture ? 'error' : ''}
            />
            {errors.picture && <span className="error-message">{errors.picture}</span>}
            {picture && !errors.picture && (
              <div className="user-form-preview">
                <img src={picture} alt="Preview" onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }} />
              </div>
            )}
          </div>

          <div className="user-form-actions">
            <button type="button" onClick={onCancel} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              {user ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

