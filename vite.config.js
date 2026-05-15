import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
    },
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    include: [
      '@mui/material',
      '@mui/system',
      '@mui/material/Box',
      '@mui/material/TextField',
      '@mui/material/Button',
      '@mui/material/IconButton',
      '@mui/material/Avatar',
      '@mui/material/InputAdornment',
      '@mui/material/List',
      '@mui/material/ListItem',
      '@mui/material/ListItemButton',
      '@mui/material/ListItemIcon',
      '@mui/material/ListItemText',
      '@mui/material/Typography',
      '@mui/icons-material/Search',
      '@mui/icons-material/NotificationsNone',
      '@mui/icons-material/Add',
      '@mui/icons-material/People',
    ],
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
})
