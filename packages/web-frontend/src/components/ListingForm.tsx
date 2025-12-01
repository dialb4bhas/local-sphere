import { useState } from 'react';
import { CreateListingRequest } from '@home-business/shared';

interface ListingFormProps {
  onSubmit: (data: CreateListingRequest) => void;
}

export function ListingForm({ onSubmit }: ListingFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    images: [] as string[]
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.price || isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Valid price is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    // Use San Francisco coordinates as default location
    const listingData: CreateListingRequest = {
      title: formData.title,
      description: formData.description,
      price: Number(formData.price),
      lat: 37.7749,
      lon: -122.4194,
      images: formData.images
    };

    onSubmit(listingData);
  };

  return (
    <form onSubmit={handleSubmit} className="listing-form">
      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          data-testid="title-input"
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          data-testid="description-input"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
        {errors.description && <span className="error">{errors.description}</span>}
      </div>

      <div>
        <label htmlFor="price">Price</label>
        <input
          id="price"
          data-testid="price-input"
          type="number"
          step="0.01"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        />
        {errors.price && <span className="error">{errors.price}</span>}
      </div>

      <button type="submit" data-testid="submit-button">
        Create Listing
      </button>
    </form>
  );
}