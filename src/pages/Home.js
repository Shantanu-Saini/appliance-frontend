import React from 'react';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Box,
  Chip
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  const appliances = [
    'Cooler', 'TV', 'Fridge', 'Washing Machine',
    'Mixer/Grinder', 'AC', 'Fan'
  ];

  const features = [
    {
      title: 'Easy Complaint Registration',
      description: 'Register your appliance repair complaints with just a few clicks. Include photos and detailed descriptions.'
    },
    {
      title: 'Real-time Status Tracking',
      description: 'Track your complaint status from submission to completion with live updates.'
    },
    {
      title: 'Expert Technicians',
      description: 'Our certified technicians are assigned based on your location and appliance expertise.'
    },
    {
      title: 'Transparent Pricing',
      description: 'Clear service charges and technician commissions with multiple payment options.'
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box textAlign="center" sx={{ mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Professional Appliance Repair Services
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
          Get your appliances fixed by expert technicians in your area
        </Typography>

        {!user ? (
          <Box>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/register"
              sx={{ mr: 2 }}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/login"
            >
              Login
            </Button>
          </Box>
        ) : (
          <Button
            variant="contained"
            size="large"
            component={Link}
            to={user.role === 'customer' ? '/customer/dashboard' :
                user.role === 'technician' ? '/technician/dashboard' : '/admin/dashboard'}
          >
            Go to Dashboard
          </Button>
        )}
      </Box>

      {/* Appliances We Service */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom>
          Appliances We Repair
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mt: 2 }}>
          {appliances.map((appliance) => (
            <Chip
              key={appliance}
              label={appliance}
              variant="outlined"
              sx={{ fontSize: '1rem', py: 1 }}
            />
          ))}
        </Box>
      </Box>

      {/* Features */}
      <Typography variant="h4" component="h2" textAlign="center" gutterBottom sx={{ mb: 4 }}>
        Why Choose Us?
      </Typography>
      <Grid container spacing={4}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Call to Action */}
      <Box textAlign="center" sx={{ mt: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Ready to Get Your Appliance Fixed?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Join thousands of satisfied customers who trust us with their appliance repairs.
        </Typography>
        {!user && (
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/register"
          >
            Register Now
          </Button>
        )}
      </Box>
    </Container>
  );
};

export default Home;
