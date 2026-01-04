import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Chip,
  Alert
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const CustomerDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { user } = useAuth();

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await api.get('/complaints/my-complaints');
      setComplaints(response.data);
    } catch (error) {
      setError('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Assigned': return 'info';
      case 'In Progress': return 'primary';
      case 'Completed': return 'success';
      case 'Cancelled': return 'error';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography>Loading dashboard...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          Welcome back, {user?.name}!
        </Typography>
        <Button
          variant="contained"
          component={Link}
          to="/customer/complaint/new"
        >
          New Complaint
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary">
                Total Complaints
              </Typography>
              <Typography variant="h4">
                {complaints.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="warning.main">
                Pending
              </Typography>
              <Typography variant="h4">
                {complaints.filter(c => c.status === 'Pending').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="primary.main">
                In Progress
              </Typography>
              <Typography variant="h4">
                {complaints.filter(c => ['Assigned', 'In Progress'].includes(c.status)).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="success.main">
                Completed
              </Typography>
              <Typography variant="h4">
                {complaints.filter(c => c.status === 'Completed').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Complaints List */}
      <Typography variant="h5" component="h2" gutterBottom>
        Your Complaints
      </Typography>

      {complaints.length === 0 ? (
        <Alert severity="info">
          You haven't registered any complaints yet.{' '}
          <Button component={Link} to="/customer/complaint/new" size="small">
            Register your first complaint
          </Button>
        </Alert>
      ) : (
        <Grid container spacing={3}>
          {complaints.map((complaint) => (
            <Grid item xs={12} md={6} key={complaint._id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">
                      {complaint.appliance} Repair
                    </Typography>
                    <Chip
                      label={complaint.status}
                      color={getStatusColor(complaint.status)}
                      size="small"
                    />
                  </Box>

                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Problem:</strong> {complaint.problem}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Service Charge:</strong> ₹{complaint.serviceCharge}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Payment Status:</strong> {complaint.paymentStatus}
                  </Typography>

                  {complaint.assignedTechnician && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      <strong>Technician:</strong> {complaint.assignedTechnician.name}
                    </Typography>
                  )}

                  {complaint.scheduledDate && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      <strong>Scheduled:</strong> {new Date(complaint.scheduledDate).toLocaleDateString()}
                    </Typography>
                  )}

                  {complaint.completedDate && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      <strong>Completed:</strong> {new Date(complaint.completedDate).toLocaleDateString()}
                    </Typography>
                  )}

                  {complaint.customerRating && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <Typography variant="body2">Your Rating:</Typography>
                      <Chip
                        label={`${complaint.customerRating}/5`}
                        size="small"
                        color="success"
                      />
                    </Box>
                  )}

                  <Box sx={{ mt: 2 }}>
                    <Button
                      size="small"
                      variant="outlined"
                      component={Link}
                      to={`/customer/complaint/${complaint._id}`}
                    >
                      View Details
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default CustomerDashboard;
