import React, { useEffect, useState } from 'react';
import { getPersons, deletePerson } from '../services/api';
import PersonActions from './PersonActions';
import EditPersonModal from './EditPersonModal';
import DeleteConfirmationModal from './DeleteConfirmationModal';

const PersonList = () => {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingPerson, setEditingPerson] = useState(null);
  const [deletingPerson, setDeletingPerson] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingIds, setDeletingIds] = useState(new Set());

  useEffect(() => {
    const fetchPersons = async () => {
      try {
        setLoading(true);
        const res = await getPersons();
        // Handle different response structures
        const data = res?.data || res || [];
        setPersons(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err) {
        console.error('Error fetching persons:', err);
        setError('Failed to load persons. Please check if the backend is running.');
        setPersons([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPersons();
  }, []);

  const handleEdit = (person) => {
    setEditingPerson(person);
    setIsEditModalOpen(true);
  };

  const handleDelete = (person) => {
    const serialNumber = persons.findIndex(p => p.id === person.id) + 1;
    setDeletingPerson({...person, serialNumber});
    setIsDeleteModalOpen(true);
  };

  const handleEditSuccess = () => {
    // Refresh the list after successful edit
    const fetchPersons = async () => {
      try {
        const res = await getPersons();
        const data = res?.data || res || [];
        setPersons(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error refreshing persons:', err);
      }
    };
    fetchPersons();
  };

  const handleDeleteConfirm = async () => {
    if (!deletingPerson) return;
    
    try {
      setDeletingIds(prev => new Set([...prev, deletingPerson.id]));
      await deletePerson(deletingPerson.id);
      
      // Remove from local state
      setPersons(prev => prev.filter(p => p.id !== deletingPerson.id));
      
      // Close modal
      setIsDeleteModalOpen(false);
      setDeletingPerson(null);
      
      alert('Person deleted successfully! 🗑️');
    } catch (err) {
      console.error('Error deleting person:', err);
      alert('Error deleting person. Please try again.');
    } finally {
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(deletingPerson.id);
        return newSet;
      });
    }
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setEditingPerson(null);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingPerson(null);
  };

  if (loading) {
    return (
      <div className="person-list">
        <h2 className="list-title">Person List</h2>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading persons...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="person-list">
        <h2 className="list-title">Person List</h2>
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <p className="error-text">{error}</p>
          <button 
            className="retry-button"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="person-list">
      <h2 className="list-title">Person List</h2>
      <p className="list-description">
        {persons.length === 0 
          ? "No persons found. Add some using the form above!" 
          : `Found ${persons.length} person${persons.length === 1 ? '' : 's'} (Serial #1-${persons.length})`
        }
      </p>
      
      {persons.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <p className="empty-text">No persons to display</p>
          <p className="empty-subtext">Use the form above to add your first person</p>
        </div>
      ) : (
        <div className="persons-grid">
          {persons.map((person, index) => (
            <div 
              key={person.id} 
              className="person-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="person-header">
                <div className="person-avatar">
                  {person.name ? person.name.charAt(0).toUpperCase() : '?'}
                </div>
                <div className="person-info">
                  <h3 className="person-name">{person.name || 'Unknown'}</h3>
                  <p className="person-age">Age: {person.age || 'N/A'}</p>
                </div>
              </div>
              
              <div className="person-details">
                <div className="detail-item">
                  <span className="detail-label">🆔 Aadhar:</span>
                  <span className="detail-value">
                    {person.aadhar?.aadharNumber || person.addressNumber || 'Not provided'}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">🏠 Address:</span>
                  <span className="detail-value">
                    {person.aadhar?.address || person.addressStreet || 'Not provided'}
                  </span>
                </div>
              </div>
              
              <div className="person-footer">
                <div className="person-serial">#{index + 1}</div>
                <PersonActions 
                  person={person}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  isDeleting={deletingIds.has(person.id)}
                />
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Modals */}
      <EditPersonModal
        person={editingPerson}
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        onSuccess={handleEditSuccess}
      />
      
      <DeleteConfirmationModal
        person={deletingPerson}
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleDeleteConfirm}
        isDeleting={deletingPerson && deletingIds.has(deletingPerson.id)}
        serialNumber={deletingPerson?.serialNumber}
      />
    </div>
  );
};

export default PersonList;
