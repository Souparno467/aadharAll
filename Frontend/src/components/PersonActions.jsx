import React from 'react';

const PersonActions = ({ person, onEdit, onDelete, isDeleting }) => {
  return (
    <div className="person-actions">
      <button 
        className="action-button edit-button"
        onClick={() => onEdit(person)}
        title="Edit person"
      >
        <span className="button-icon">✏️</span>
        <span className="button-text">Edit</span>
      </button>
      
      <button 
        className="action-button delete-button"
        onClick={() => onDelete(person)}
        disabled={isDeleting}
        title="Delete person"
      >
        <span className="button-icon">
          {isDeleting ? '⏳' : '🗑️'}
        </span>
        <span className="button-text">
          {isDeleting ? 'Deleting...' : 'Delete'}
        </span>
      </button>
    </div>
  );
};

export default PersonActions;
