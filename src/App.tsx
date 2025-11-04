import React, { useState, useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import Navigation from './components/Navigation';
import ArticleID from './components/ArticleID';
import ArticleURL from './components/ArticleURL';
import LiveTV from './components/LiveTV';

// Define the type for active component
type ActiveComponent = 'articleID' | 'articleURL' | 'liveTV';
type ThemeMode = 'light' | 'dark' | 'auto';

// Function to get system preference
const getSystemTheme = (): 'light' | 'dark' => {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

function App() {
  const [activeComponent, setActiveComponent] = useState<ActiveComponent>('articleID');
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');

  // Create theme based on selected mode
  const theme = useMemo(() => {
    let mode: 'light' | 'dark' = 'light';
    
    if (themeMode === 'auto') {
      mode = getSystemTheme();
    } else {
      mode = themeMode;
    }

    return createTheme({
      palette: {
        mode,
        primary: {
          main: '#1976d2',
        },
        secondary: {
          main: '#dc004e',
        },
        background: {
          default: mode === 'light' ? '#f5f5f5' : '#121212',
          paper: mode === 'light' ? '#ffffff' : '#1e1e1e',
        },
      },
      typography: {
        h4: {
          fontWeight: 600,
        },
        h6: {
          fontWeight: 600,
        },
      },
    });
  }, [themeMode]);

  const handleThemeChange = (newTheme: ThemeMode) => {
    setThemeMode(newTheme);
  };

  const renderComponent = () => {
    switch (activeComponent) {
      case 'articleID':
        return <ArticleID currentTheme={themeMode} />;
      case 'articleURL':
        return <ArticleURL currentTheme={themeMode} />;
      case 'liveTV':
        return <LiveTV currentTheme={themeMode} />;
      default:
        return <ArticleID currentTheme={themeMode} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh' }}>
        <Navigation 
          activeComponent={activeComponent} 
          setActiveComponent={setActiveComponent}
           currentTheme={themeMode} onThemeChange={handleThemeChange} 
        />
        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1, 
            p: 3,
            backgroundColor: 'background.default',
            overflow: 'auto'
          }}
        >
          {renderComponent()}
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;