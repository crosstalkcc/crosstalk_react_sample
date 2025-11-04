import React from 'react';
import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Divider,
    MenuItem,
    Select,
    Button,
} from '@mui/material';
import {
    Home as HomeIcon,
    OpenInNew,
    Person as PersonIcon,
    Settings as SettingsIcon,
} from '@mui/icons-material';

interface NavigationProps {
    activeComponent: string;
    setActiveComponent: (component: 'articleID' | 'articleURL' | 'liveTV') => void;
    currentTheme: string;
    onThemeChange: (theme: 'light' | 'dark' | 'auto') => void;
}

const drawerWidth = 240;

const Navigation: React.FC<NavigationProps> = ({ activeComponent, setActiveComponent, currentTheme, onThemeChange }) => {
    const handleThemeChange = (event: any) => {
        onThemeChange(event.target.value as 'light' | 'dark' | 'auto');
    };
    const menuItems = [
        { text: 'Comments with ID', icon: <HomeIcon />, component: 'articleID' as const },
        { text: 'Comments with URL', icon: <PersonIcon />, component: 'articleURL' as const },
        { text: 'Live Chat with Video', icon: <SettingsIcon />, component: 'liveTV' as const },
    ];

    return (
        <Drawer
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                },
            }}
            variant="permanent"
            anchor="left"
        >
            <Toolbar />
            <Divider />
            <List>
                {menuItems.map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton
                            selected={activeComponent === item.component}
                            onClick={() => setActiveComponent(item.component)}
                        >
                            <ListItemIcon>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
                <ListItem>
                    <Button size='small' variant="outlined" href="https://crosstalk.cc" endIcon={<OpenInNew/>} target='_blank'>
                        crosstalk.cc
                    </Button>
                </ListItem>
                <ListItem>
                    <Button size='small' variant="outlined" href="https://www.npmjs.com/package/crosstalk-comments-livechat-react" endIcon={<OpenInNew/>} target='_blank'>
                        NPM Package
                    </Button>
                </ListItem>
            </List>
            <Select
                value={currentTheme}
                label="Theme"
                onChange={handleThemeChange}
            >
                <MenuItem value="light">Light</MenuItem>
                <MenuItem value="dark">Dark</MenuItem>
                <MenuItem value="auto">Auto (System Preference)</MenuItem>
            </Select>
        </Drawer>
    );
};

export default Navigation;