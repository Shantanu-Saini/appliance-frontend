import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const ComplaintForm = () => {
  const [formData, setFormData] = useState({
    appliance: '',
    problem: '',
    serviceCharge: '',
    technicianCommission: ''
  });
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  const appliances = [
    'Cooler', 'TV', 'Fridge', 'Washing Machine',
    'Mixer/Grinder', 'AC', 'Fan', 'Other'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const onDrop = (acceptedFiles) => {
    setImages(prev => [...prev, ...acceptedFiles].slice(0, 5)); // Max 5 images
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: 'image/*',
    maxFiles: 5
  });

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formDataToSend = new FormData();

      // Add form fields
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });

      // Add images
      images.forEach((image, index) => {
        formDataToSend.append('images', image);
      });

      const response = await api.post('/complaints', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      navigate('/customer/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Register New Complaint
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Appliance Type *</InputLabel>
                <Select
                  name="appliance"
                  value={formData.appliance}
                  onChange={handleChange}
                  label="Appliance Type *"
                  required
                >
                  {appliances.map((appliance) => (
                    <MenuItem key={appliance} value={appliance}>
                      {appliance}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                margin="normal"
                required
                fullWidth
                name="serviceCharge"
                label="Service Charge (₹)"
                type="number"
                value={formData.serviceCharge}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <TextField
            margin="normal"
            required
            fullWidth
            name="problem"
            label="Problem Description"
            multiline
            rows={4}
            value={formData.problem}
            onChange={handleChange}
            placeholder="Describe the issue with your appliance in detail..."
          />

          <TextField
            margin="normal"
            fullWidth
            name="technicianCommission"
            label="Technician Commission (₹)"
            type="number"
            value={formData.technicianCommission}
            onChange={handleChange}
            helperText="Amount to be paid to the technician for this service"
          />

          {/* Image Upload Section */}
          <Box sx={{ mt: 3, mb: 2 }}>
            <Typography variant="h6" gutterBottom>
              Upload Images (Optional)
            </Typography>
            <Box
              {...getRootProps()}
              sx={{
                border: '2px dashed #ccc',
                borderRadius: 2,
                p: 3,
                textAlign: 'center',
                cursor: 'pointer',
                bgcolor: isDragActive ? 'action.hover' : 'background.paper',
                '&:hover': {
                  borderColor: 'primary.main'
                }
              }}
            >
              <input {...getInputProps()} />
              <Typography>
                {isDragActive
                  ? 'Drop the images here...'
                  : 'Drag & drop images here, or click to select files'
                }
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Maximum 5 images, each up to 5MB
              </Typography>
            </Box>

            {/* Image Preview */}
            {images.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Selected Images:
                </Typography>
                <Grid container spacing={1}>
                  {images.map((image, index) => (
                    <Grid item key={index}>
                      <Box
                        sx={{
                          position: 'relative',
                          display: 'inline-block'
                        }}
                      >
                        <img
                          src={URL.createObjectURL(image)}
                          alt={`Preview ${index + 1}`}
                          style={{
                            width: 80,
                            height: 80,
                            objectFit: 'cover',
                            borderRadius: 4
                          }}
                        />
                        <Button
                          size="small"
                          onClick={() => removeImage(index)}
                          sx={{
                            position: 'absolute',
                            top: -8,
                            right: -8,
                            minWidth: 24,
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            bgcolor: 'error.main',
                            color: 'white',
                            '&:hover': {
                              bgcolor: 'error.dark'
                            }
                          }}
                        >
                          ×
                        </Button>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{ flex: 1 }}
            >
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/customer/dashboard')}
              sx={{ flex: 1 }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default ComplaintForm;
