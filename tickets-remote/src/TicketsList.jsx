import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton
} from '@mui/material';
import { Add, Visibility, Edit, CheckCircle, Cancel } from '@mui/icons-material';

const initialTickets = [
  { id: 1, title: 'Login issue with SSO', description: 'Users unable to login using SSO', priority: 'High', status: 'Open', assignedTo: 'John Doe', createdAt: '2024-03-01' },
  { id: 2, title: 'Page load slow on dashboard', description: 'Dashboard takes more than 5 seconds to load', priority: 'Medium', status: 'In Progress', assignedTo: 'Jane Smith', createdAt: '2024-03-02' },
  { id: 3, title: 'Export functionality not working', description: 'Unable to export reports to PDF', priority: 'Low', status: 'Open', assignedTo: 'Bob Johnson', createdAt: '2024-03-03' },
  { id: 4, title: 'Mobile responsive issues', description: 'UI breaks on mobile devices', priority: 'High', status: 'Resolved', assignedTo: 'Alice Brown', createdAt: '2024-02-28' },
  { id: 5, title: 'Notification delays', description: 'Email notifications not sending on time', priority: 'Medium', status: 'Open', assignedTo: 'Charlie Wilson', createdAt: '2024-03-04' },
  { id: 6, title: 'Database connection error', description: 'Intermittent connection timeouts', priority: 'Critical', status: 'In Progress', assignedTo: 'David Lee', createdAt: '2024-03-05' }
];

const TicketsList = () => {
  const [tickets, setTickets] = useState(initialTickets);
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  const filteredTickets = tickets.filter(ticket => {
    return filterStatus === 'all' || ticket.status === filterStatus;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return '#d32f2f';
      case 'High': return '#f57c00';
      case 'Medium': return '#1976d2';
      case 'Low': return '#388e3c';
      default: return '#757575';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return '#1976d2';
      case 'In Progress': return '#f57c00';
      case 'Resolved': return '#388e3c';
      case 'Closed': return '#757575';
      default: return '#757575';
    }
  };

  const handleView = (ticket) => {
    setSelectedTicket(ticket);
    setViewDialogOpen(true);
  };

  const handleEdit = (ticket) => {
    setSelectedTicket(ticket);
    setEditDialogOpen(true);
  };

  const handleAdd = () => {
    setSelectedTicket(null);
    setAddDialogOpen(true);
  };

  const handleStatusChange = (ticketId, newStatus) => {
    setTickets(tickets.map(ticket =>
      ticket.id === ticketId ? { ...ticket, status: newStatus } : ticket
    ));
  };

  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'Open').length,
    inProgress: tickets.filter(t => t.status === 'In Progress').length,
    resolved: tickets.filter(t => t.status === 'Resolved').length
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Support Tickets
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAdd}
        >
          New Ticket
        </Button>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <Card sx={{ flex: 1, minWidth: 200 }}>
          <CardContent>
            <Typography color="text.secondary" gutterBottom>
              Total Tickets
            </Typography>
            <Typography variant="h3" color="primary">
              {stats.total}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, minWidth: 200 }}>
          <CardContent>
            <Typography color="text.secondary" gutterBottom>
              Open
            </Typography>
            <Typography variant="h3" sx={{ color: '#1976d2' }}>
              {stats.open}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, minWidth: 200 }}>
          <CardContent>
            <Typography color="text.secondary" gutterBottom>
              In Progress
            </Typography>
            <Typography variant="h3" sx={{ color: '#f57c00' }}>
              {stats.inProgress}
            </Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, minWidth: 200 }}>
          <CardContent>
            <Typography color="text.secondary" gutterBottom>
              Resolved
            </Typography>
            <Typography variant="h3" sx={{ color: '#388e3c' }}>
              {stats.resolved}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Card>
        <CardContent>
          <Box sx={{ mb: 2 }}>
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Filter by Status</InputLabel>
              <Select
                value={filterStatus}
                label="Filter by Status"
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <MenuItem value="all">All Tickets</MenuItem>
                <MenuItem value="Open">Open</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Resolved">Resolved</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <List>
            {filteredTickets.map((ticket) => (
              <ListItem
                key={ticket.id}
                sx={{
                  border: '1px solid #e0e0e0',
                  borderRadius: 1,
                  mb: 1,
                  backgroundColor: '#fafafa',
                  '&:hover': { backgroundColor: '#f5f5f5' }
                }}
              >
                <ListItemText
                  disableTypography
                  primary={
                    <Box sx={{ width: '100%' }}>
                      <Typography variant="h6" component="div" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {ticket.title}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip
                          label={ticket.priority}
                          size="small"
                          sx={{
                            backgroundColor: getPriorityColor(ticket.priority),
                            color: 'white',
                            fontWeight: 'bold'
                          }}
                        />
                        <Chip
                          label={ticket.status}
                          size="small"
                          sx={{
                            backgroundColor: getStatusColor(ticket.status),
                            color: 'white'
                          }}
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary" component="div" sx={{ mt: 1 }}>
                        {ticket.description}
                      </Typography>
                      <Box sx={{ mt: 1, display: 'flex', gap: 2 }}>
                        <Typography variant="caption" component="div">
                          Assigned to: {ticket.assignedTo}
                        </Typography>
                        <Typography variant="caption" component="div">
                          Created: {ticket.createdAt}
                        </Typography>
                      </Box>
                    </Box>
                  }
                />
                <ListItemSecondaryAction>
                  <IconButton size="small" onClick={() => handleView(ticket)}>
                    <Visibility />
                  </IconButton>
                  <IconButton size="small" onClick={() => handleEdit(ticket)}>
                    <Edit />
                  </IconButton>
                  {ticket.status === 'Open' && (
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleStatusChange(ticket.id, 'In Progress')}
                    >
                      <CheckCircle />
                    </IconButton>
                  )}
                  {ticket.status === 'In Progress' && (
                    <IconButton
                      size="small"
                      color="success"
                      onClick={() => handleStatusChange(ticket.id, 'Resolved')}
                    >
                      <CheckCircle />
                    </IconButton>
                  )}
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Ticket Details</DialogTitle>
        <DialogContent>
          {selectedTicket && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="h6" gutterBottom>{selectedTicket.title}</Typography>
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Chip label={selectedTicket.priority} size="small" sx={{ backgroundColor: getPriorityColor(selectedTicket.priority), color: 'white' }} />
                <Chip label={selectedTicket.status} size="small" sx={{ backgroundColor: getStatusColor(selectedTicket.status), color: 'white' }} />
              </Box>
              <Typography variant="body1" paragraph>{selectedTicket.description}</Typography>
              <Typography variant="body2">Assigned to: {selectedTicket.assignedTo}</Typography>
              <Typography variant="body2">Created: {selectedTicket.createdAt}</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Ticket</DialogTitle>
        <DialogContent>
          {selectedTicket && (
            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                label="Title"
                fullWidth
                defaultValue={selectedTicket.title}
              />
              <TextField
                label="Description"
                fullWidth
                multiline
                rows={4}
                defaultValue={selectedTicket.description}
              />
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  defaultValue={selectedTicket.priority}
                  label="Priority"
                >
                  <MenuItem value="Critical">Critical</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="Low">Low</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  defaultValue={selectedTicket.status}
                  label="Status"
                >
                  <MenuItem value="Open">Open</MenuItem>
                  <MenuItem value="In Progress">In Progress</MenuItem>
                  <MenuItem value="Resolved">Resolved</MenuItem>
                  <MenuItem value="Closed">Closed</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label="Assigned To"
                fullWidth
                defaultValue={selectedTicket.assignedTo}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setEditDialogOpen(false)}>Save</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Ticket</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Title"
              fullWidth
              placeholder="Enter ticket title"
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={4}
              placeholder="Describe the issue"
            />
            <FormControl fullWidth>
              <InputLabel>Priority</InputLabel>
              <Select
                label="Priority"
                defaultValue="Medium"
              >
                <MenuItem value="Critical">Critical</MenuItem>
                <MenuItem value="High">High</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="Low">Low</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                label="Status"
                defaultValue="Open"
              >
                <MenuItem value="Open">Open</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Assigned To"
              fullWidth
              placeholder="Enter assignee name"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setAddDialogOpen(false)}>Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TicketsList;
