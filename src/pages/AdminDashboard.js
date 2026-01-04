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
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingJobs: 0,
    completedJobs: 0,
    totalRevenue: 0
  });
  const [complaints, setComplaints] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [assignmentDialog, setAssignmentDialog] = useState(false);
  const [selectedTechnician, setSelectedTechnician] = useState('');

  const { user } = useAuth();

  useEffect(() => {
    fetchStats();
    fetchComplaints();
    fetchTechnicians();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Failed to load stats');
    }
  };

  const fetchComplaints = async () => {
    try {
      const response = await api.get('/admin/complaints');
      setComplaints(response.data);
    } catch (error) {
      setError('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  const fetchTechnicians = async () => {
    try {
      const response = await api.get('/admin/technicians');
      setTechnicians(response.data);
    } catch (error) {
      console.error('Failed to load technicians');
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

  const handleAssignTechnician = async () => {
    try {
      await api.put(`/admin/complaints/${selectedComplaint._id}/assign`, {
        technicianId: selectedTechnician
      });
      setAssignmentDialog(false);
      setSelectedComplaint(null);
      setSelectedTechnician('');
      fetchComplaints();
    } catch (error) {
      setError('Failed to assign technician');
    }
  };

  const openAssignmentDialog = (complaint) => {
    setSelectedComplaint(complaint);
    setSelectedTechnician(complaint.assignedTechnician?._id || '');
    setAssignmentDialog(true);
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
      <Typography variant="h4" component="h1" gutterBottom>
        Admin Dashboard
      </Typography>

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
                {stats.totalComplaints}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="warning.main">
                Pending Jobs
              </Typography>
              <Typography variant="h4">
                {stats.pendingJobs}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="success.main">
                Completed Jobs
              </Typography>
              <Typography variant="h4">
                {stats.completedJobs}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="secondary">
                Total Revenue
              </Typography>
              <Typography variant="h4">
                ₹{stats.totalRevenue}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Complaints Management */}
      <Typography variant="h5" component="h2" gutterBottom sx={{ mt: 4 }}>
        Complaint Management
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Appliance</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Technician</TableCell>
              <TableCell>Service Charge</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {complaints.map((complaint) => (
              <TableRow key={complaint._id}>
                <TableCell>{complaint.appliance}</TableCell>
                <TableCell>{complaint.customer.name}</TableCell>
                <TableCell>
                  <Chip
                    label={complaint.status}
                    color={getStatusColor(complaint.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {complaint.assignedTechnician?.name || 'Not Assigned'}
                </TableCell>
                <TableCell>₹{complaint.serviceCharge}</TableCell>
                <TableCell>
                  {complaint.status === 'Pending' && (
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => openAssignmentDialog(complaint)}
                    >
                      Assign Technician
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Technician Assignment Dialog */}
      <Dialog open={assignmentDialog} onClose={() => setAssignmentDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Assign Technician</DialogTitle>
        <DialogContent>
          {selectedComplaint && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1">
                {selectedComplaint.appliance} Repair
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Customer: {selectedComplaint.customer.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Problem: {selectedComplaint.problem}
              </Typography>
            </Box>
          )}

          <FormControl fullWidth margin="normal">
            <InputLabel>Select Technician</InputLabel>
            <Select
              value={selectedTechnician}
              onChange={(e) => setSelectedTechnician(e.target.value)}
              label="Select Technician"
            >
              {technicians.map((tech) => (
                <MenuItem key={tech._id} value={tech._id}>
                  {tech.name} - {tech.area}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignmentDialog(false)}>Cancel</Button>
          <Button
            onClick={handleAssignTechnician}
            variant="contained"
            disabled={!selectedTechnician}
          >
            Assign
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminDashboard;
