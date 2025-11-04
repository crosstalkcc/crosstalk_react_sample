import React from 'react';
import {
  Paper,
  Typography,
  Box,
} from '@mui/material';
import { CrossTalkVideoPlayer } from 'crosstalk-comments-livechat-react';

interface themeProps {
  currentTheme: string
}

const LiveTV: React.FC<themeProps> = ({currentTheme}) => {
  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Live TV With Live Chat sample
        </Typography>

        <CrossTalkVideoPlayer key={currentTheme} pageID="livetv" wp="crosstalkDemo" theme={currentTheme} ytvid="miVz9nsMYEw" style={{width:'100%', marginTop:'10px'}} />
      </Paper>
    </Box>
  );
};

export default LiveTV;