import React from 'react';

const DeleteConfirmationModal = ({ person, isOpen, onClose, onConfirm, isDeleting, serialNumber }) => {
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-container delete-modal">
        <div className="modal-header">
          <h2 className="modal-title delete-title">
            <span className="warning-icon">⚠️</span>
            Delete Person
          </h2>
          <button className="close-button" onClick={onClose} disabled={isDeleting}>
            <span className="close-icon">✕</span>
          </button>
        </div>
        
        <div className="modal-body">
          <div className="delete-content">
            <div className="person-preview">
              <div className="preview-avatar">
                {person?.name ? person.name.charAt(0).toUpperCase() : '?'}
              </div>
              <div className="preview-info">
                <h3 className="preview-name">{person?.name || 'Unknown'}</h3>
                <p className="preview-details">
                  Age: {person?.age || 'N/A'} • Serial: #{serialNumber}
                </p>
              </div>
            </div>
            
            <div className="warning-message">
              <p>Are you sure you want to delete this person?</p>
              <p className="warning-text">This action cannot be undone.</p>
            </div>
          </div>

          <div className="modal-actions">
            <button 
              type="button" 
              className="cancel-button"
              onClick={onClose}
              disabled={isDeleting}
            >
              Cancel
            </button>
            <button 
              type="button" 
              className={`delete-confirm-button ${isDeleting ? 'deleting' : ''}`}
              onClick={onConfirm}
              disabled={isDeleting}
            >
              <span className="button-text">
                {isDeleting ? 'Deleting...' : 'Delete Person'}
              </span>
              <span className="button-icon">
                {isDeleting ? '⏳' : '🗑️'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
