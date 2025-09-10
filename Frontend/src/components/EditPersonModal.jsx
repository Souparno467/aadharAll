import React, { useState, useEffect } from 'react';
import { updatePerson } from '../services/api';

const EditPersonModal = ({ person, isOpen, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: '',
    age: '',
    aadharNumber: '',
    addressStreet: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (person && isOpen) {
      setForm({
        name: person.name || '',
        age: person.age || '',
        aadharNumber: person.aadhar?.aadharNumber || person.addressNumber || '',
        addressStreet: person.aadhar?.address || person.addressStreet || ''
      });
    }
  }, [person, isOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Basic validation
    if (!form.name.trim() || !form.age || !form.aadharNumber.trim() || !form.addressStreet.trim()) {
      alert('Please fill in all fields.');
      setIsSubmitting(false);
      return;
    }
    
    const payload = {
      name: form.name.trim(),
      age: parseInt(form.age),
      aadhar: {
        aadharNumber: form.aadharNumber.trim(),
        address: form.addressStreet.trim()
      }
    };
    
    try {
      await updatePerson(person.id, payload);
      onSuccess();
      onClose();
      alert('Person updated successfully! ✨');
    } catch (err) {
      console.error('Error updating person:', err);
      alert('Error updating person. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-container">
        <div className="modal-header">
          <h2 className="modal-title">Edit Person</h2>
          <button className="close-button" onClick={onClose}>
            <span className="close-icon">✕</span>
          </button>
        </div>
        
        <div className="modal-body">
          <form onSubmit={handleSubmit} className="edit-form">
            <div className="form-group">
              <label htmlFor="edit-name" className="form-label">
                <span className="label-text">Full Name</span>
                <span className="label-icon">👤</span>
              </label>
              <input
                id="edit-name"
                name="name"
                type="text"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-age" className="form-label">
                <span className="label-text">Age</span>
                <span className="label-icon">🎂</span>
              </label>
              <input
                id="edit-age"
                name="age"
                type="number"
                placeholder="Enter age"
                value={form.age}
                onChange={handleChange}
                className="form-input"
                min="1"
                max="120"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-aadharNumber" className="form-label">
                <span className="label-text">Aadhar Number</span>
                <span className="label-icon">🆔</span>
              </label>
              <input
                id="edit-aadharNumber"
                name="aadharNumber"
                type="text"
                placeholder="Enter 12-digit Aadhar number"
                value={form.aadharNumber}
                onChange={handleChange}
                className="form-input"
                pattern="[0-9]{12}"
                maxLength="12"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-addressStreet" className="form-label">
                <span className="label-text">Address</span>
                <span className="label-icon">🏠</span>
              </label>
              <input
                id="edit-addressStreet"
                name="addressStreet"
                type="text"
                placeholder="Enter street address"
                value={form.addressStreet}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="modal-actions">
              <button 
                type="button" 
                className="cancel-button"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className={`save-button ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                <span className="button-text">
                  {isSubmitting ? 'Updating...' : 'Update Person'}
                </span>
                <span className="button-icon">
                  {isSubmitting ? '⏳' : '💾'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditPersonModal;
