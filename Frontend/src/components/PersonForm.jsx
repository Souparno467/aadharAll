import React, { useState } from 'react';
import { createPerson } from '../services/api';

const PersonForm = () => {
  const [form, setForm] = useState({
    name: '',
    age: '',
    aadharNumber: '',
    addressStreet: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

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
      await createPerson(payload);
      // Reset form
      setForm({
        name: '',
        age: '',
        aadharNumber: '',
        addressStreet: ''
      });
      alert('Person created successfully! ✨');
    } catch (err) {
      console.error('Error creating person:', err);
      alert('Error creating person. Please check if the backend is running and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="person-form">
      <h2 className="form-title">Add New Person</h2>
      <p className="form-description">Enter the person's details below</p>
      
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            <span className="label-text">Full Name</span>
            <span className="label-icon">👤</span>
          </label>
          <input
            id="name"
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
          <label htmlFor="age" className="form-label">
            <span className="label-text">Age</span>
            <span className="label-icon">🎂</span>
          </label>
          <input
            id="age"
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
          <label htmlFor="aadharNumber" className="form-label">
            <span className="label-text">Aadhar Number</span>
            <span className="label-icon">🆔</span>
          </label>
          <input
            id="aadharNumber"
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
          <label htmlFor="addressStreet" className="form-label">
            <span className="label-text">Address</span>
            <span className="label-icon">🏠</span>
          </label>
          <input
            id="addressStreet"
            name="addressStreet"
            type="text"
            placeholder="Enter street address"
            value={form.addressStreet}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>

        <button 
          type="submit" 
          className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
          disabled={isSubmitting}
        >
          <span className="button-text">
            {isSubmitting ? 'Creating...' : 'Create Person'}
          </span>
          <span className="button-icon">
            {isSubmitting ? '⏳' : '✨'}
          </span>
        </button>
      </form>
    </div>
  );
};

export default PersonForm;
