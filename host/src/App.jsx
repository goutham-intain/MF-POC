import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { Suspense } from "react";
import { Box, Tabs, Tab, Paper, Typography, CircularProgress, Alert } from "@mui/material";
import ErrorBoundary from "./ErrorBoundary";

import "./index.css";

const AnalyticsWidget = React.lazy(() => import("analytics_remote/AnalyticsWidget"));
const UsersList = React.lazy(() => import("users_remote/UsersList"));
const TicketsList = React.lazy(() => import("tickets_remote/TicketsList"));

const App = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [error, setError] = useState(null);

  const handleTabChange = (event, newValue) => {
    setError(null);
    setCurrentTab(newValue);
  };

  const renderContent = () => {
    switch (currentTab) {
      case 0:
        return (
          <ErrorBoundary onError={(e) => setError(e.message)}>
            <Suspense fallback={
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
                <CircularProgress />
              </Box>
            }>
              <AnalyticsWidget />
            </Suspense>
          </ErrorBoundary>
        );
      case 1:
        return (
          <ErrorBoundary onError={(e) => setError(e.message)}>
            <Suspense fallback={
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
                <CircularProgress />
              </Box>
            }>
              <UsersList />
            </Suspense>
          </ErrorBoundary>
        );
      case 2:
        return (
          <ErrorBoundary onError={(e) => setError(e.message)}>
            <Suspense fallback={
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
                <CircularProgress />
              </Box>
            }>
              <TicketsList />
            </Suspense>
          </ErrorBoundary>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Box sx={{ width: 240, backgroundColor: '#1976d2', color: 'white', p: 2 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold', mt: 2 }}>
          Module Federation
        </Typography>
        <Tabs
          value={currentTab}
          onChange={handleTabChange}
          orientation="vertical"
          sx={{ color: 'white', alignItems: 'flex-start' }}
          TabIndicatorProps={{ sx: { display: 'none' } }}
        >
          <Tab
            label="Analytics"
            sx={{
              color: 'white',
              justifyContent: 'flex-start',
              pl: 0,
              '&.Mui-selected': {
                backgroundColor: '#0ea5e9',
                color: 'white',
                fontWeight: 'bold'
              }
            }}
          />
          <Tab
            label="Users"
            sx={{
              color: 'white',
              justifyContent: 'flex-start',
              pl: 0,
              '&.Mui-selected': {
                backgroundColor: '#0ea5e9',
                color: 'white',
                fontWeight: 'bold'
              }
            }}
          />
          <Tab
            label="Tickets"
            sx={{
              color: 'white',
              justifyContent: 'flex-start',
              pl: 0,
              '&.Mui-selected': {
                backgroundColor: '#0ea5e9',
                color: 'white',
                fontWeight: 'bold'
              }
            }}
          />
        </Tabs>
      </Box>
      <Box sx={{ flex: 1, p: 3, overflow: 'auto' }}>
        <Paper sx={{ minHeight: 'calc(100vh - 48px)', borderRadius: 2, p: 2 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              Error loading component: {error}
            </Alert>
          )}
          {renderContent()}
        </Paper>
      </Box>
    </Box>
  );
};

const rootElement = document.getElementById("app")

const root = ReactDOM.createRoot(rootElement)

root.render(<App />)
