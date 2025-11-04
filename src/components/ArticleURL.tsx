import React from 'react';
import {
  Paper,
  Typography,
  Box,
} from '@mui/material';
import { CrossTalkComments } from "crosstalk-comments-livechat-react";
const url = "https://test.com/tech/article/hello-123";

interface themeProps {
  currentTheme: string
}

const ArticleURL: React.FC<themeProps> = ({currentTheme}) => {
  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Imagine this is an article with some URL <code>{url}</code> and theme {currentTheme}
        </Typography>
        <Typography variant="h6">
          sample subtitle
        </Typography>
        <Typography variant="body2">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque
                    sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna
                    tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada
                    lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora
                    torquent per conubia nostra inceptos himenaeos.
                    <br />
                    Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae
                    pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed
                    diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl
                    malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad
                    litora torquent per conubia nostra inceptos himenaeos.
        </Typography>

        <CrossTalkComments key={currentTheme} wp="crosstalkDemo" url={url} theme={currentTheme} style={{minWidth:'800px', marginTop:'50px'}} />

      </Paper>
    </Box>
  );
};

export default ArticleURL;