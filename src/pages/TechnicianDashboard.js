{/* Status Update Dialog */}
      <Dialog open={statusDialog} onClose={() => setStatusDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Update Job Status</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="normal">
            <InputLabel>Status</InputLabel>
            <Select
              value={statusData.status}
              onChange={(e) => setStatusData({ ...statusData, status: e.target.value })}
              label="Status"
            >
              <MenuItem value="In Progress">In Progress</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            margin="normal"
            label="Technician Notes"
            multiline
            rows={3}
            value={statusData.technicianNotes}
            onChange={(e) => setStatusData({ ...statusData, technicianNotes: e.target.value })}
          />

          {statusData.status === 'Completed' && (
            <TextField
              fullWidth
              margin="normal"
              label="Completion Date"
              type="date"
              value={statusData.completedDate}
              onChange={(e) => setStatusData({ ...statusData, completedDate: e.target.value })}
              InputLabelProps={{
                shrink: true,
              }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStatusDialog(false)}>Cancel</Button>
          <Button onClick={handleStatusUpdate} variant="contained">
            Update Status
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TechnicianDashboard;
