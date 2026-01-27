import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Paper, Box } from '@mui/material';
import api from '../services/api';

const ComplaintDetails = () => {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const response = await api.get(`/complaints/${id}`);
        setComplaint(response.data);
      } catch (error) {
        console.error('Error fetching complaint:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaint();
  }, [id]);

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  if (!complaint) {
    return <Typography>Complaint not found.</Typography>;
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Complaint Details
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6">Title: {complaint.title}</Typography>
          <Typography variant="body1">Description: {complaint.description}</Typography>
          <Typography variant="body2">Status: {complaint.status}</Typography>
          <Typography variant="body2">Priority: {complaint.priority}</Typography>
          <Typography variant="body2">Created: {new Date(complaint.createdAt).toLocaleDateString()}</Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default ComplaintDetails;