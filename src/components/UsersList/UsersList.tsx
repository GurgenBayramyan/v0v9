import React, { useMemo, useState, useCallback } from 'react';
import { useAppDispatch } from '../../store/hooks';
import { useUsersSelector } from '../../store/features/userSlice/user.selector';
import { addUser, updateUser, removeUser } from '../../store/features/userSlice/user.slice';
import { IUser } from '../../store/features/userSlice/user.types';
import { UserCard } from './UserCard';
import { UserForm } from './UserForm';
import './UsersList.css';

export const UsersList = React.memo(() => {
    const dispatch = useAppDispatch();
    const users = useUsersSelector();
    const [editingUser, setEditingUser] = useState<IUser | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleAddUser = useCallback(() => {
        setEditingUser(null);
        setShowForm(true);
    }, []);

    const handleEditUser = useCallback((user: IUser) => {
        setEditingUser(user);
        setShowForm(true);
    }, []);

    const handleDeleteUser = useCallback((userId: string) => {
        dispatch(removeUser(userId));
    }, [dispatch]);

    const handleFormSubmit = useCallback((userData: Omit<IUser, 'id'>) => {
        if (editingUser) {
            dispatch(updateUser({ ...userData, id: editingUser.id }));
        } else {
            const newUser: IUser = {
                ...userData,
                id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            };
            dispatch(addUser(newUser));
        }
        setShowForm(false);
        setEditingUser(null);
    }, [dispatch, editingUser]);

    const handleFormCancel = useCallback(() => {
        setShowForm(false);
        setEditingUser(null);
    }, []);

    const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    }, []);

    const filteredUsers = useMemo(() => {
        if (!searchQuery.trim()) {
            return users;
        }
        const query = searchQuery.toLowerCase();
        return users.filter(user => 
            user.name.toLowerCase().includes(query) || 
            user.email.toLowerCase().includes(query)
        );
    }, [users, searchQuery]);

    const userCards = useMemo(() => {
        return filteredUsers.map((user) => (
            <UserCard 
                key={user.id} 
                user={user}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
                searchQuery={searchQuery}
            />
        ));
    }, [filteredUsers, handleEditUser, handleDeleteUser, searchQuery]);

    return (
        <>
            <div className="users-list__header">
                <div className="users-list__search-container">
                    <input
                        type="text"
                        className="users-list__search-input"
                        placeholder="Search users by name or email..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                    />
                    {searchQuery && (
                        <button
                            className="users-list__search-clear"
                            onClick={() => setSearchQuery('')}
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}
                </div>
                <button className="users-list__add-btn" onClick={handleAddUser}>
                    + Add New User
                </button>
            </div>
            {users.length === 0 ? (
                <div className="users-list__empty">
                    <p>No users found</p>
                    <button className="users-list__add-btn" onClick={handleAddUser}>
                        Add Your First User
                    </button>
                </div>
            ) : filteredUsers.length === 0 ? (
                <div className="users-list__empty">
                    <p>No users match your search "{searchQuery}"</p>
                    <button 
                        className="users-list__add-btn" 
                        onClick={() => setSearchQuery('')}
                    >
                        Clear Search
                    </button>
                </div>
            ) : (
                <div className="users-list">
                    {userCards}
                </div>
            )}
            {showForm && (
                <UserForm
                    user={editingUser}
                    onSubmit={handleFormSubmit}
                    onCancel={handleFormCancel}
                />
            )}
        </>
    );
});

UsersList.displayName = 'UsersList';

