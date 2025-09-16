import { DEFAULT_THEME } from './constants';
import { Appearance } from 'react-native';
const colors = (theme: 'light' | 'dark') => ({
  // 	Primary
  primary: {
    light: '#fb646f', // #283346
    dark: '#90caf9',
  }[theme],
  // attention
  attention: {
    light: '#fb646f',
    dark: '#f48fb1',
  }[theme],

  // Secondary
  secondary: {
    light: '#283346',
    dark: '#ff99b9',
  }[theme],

  // Error
  error: {
    light: '#dc3545',
    dark: '#d32f2f',
  }[theme],

  // Warning
  warning: {
    light: '#ffb74d',
    dark: '#f57c00',
  }[theme],

  // Info
  info: {
    light: '#64b5f6',
    dark: '#1976d2',
  }[theme],

  // Success
  success: {
    light: '#2ecc71',
    dark: '#388e3c',
  }[theme],

  gradiendStart: {
    light: '#fb646f',
    dark: '#90caf9',
  }[theme],

  gradientEnd: {
    light: '#efacb1',
    dark: '#afd6f6',
  }[theme],

  // Text Color
  text: {
    light: {
      primary: 'black',
      highlightedColor: '#fc5e3b',
      green: '#2ecc71',
      grey: '#bbb',
    },
    main: {
      primary: 'rgba(255, 255, 255, 1)',
      highlightedColor: '#fc5e3b',
      green: '#2ecc71',
      grey: '#bbb',
    },
    dark: {
      primary: 'rgba(255, 255, 255, 1)',
      highlightedColor: '#fc5e3b',
      green: '#2ecc71',
      grey: '#bbb',
    },
  }[theme],

  // Background
  background: {
    light: '#ffffff',
    dark: '#323232',
  }[theme],

  backgroundDarker: {
    light: '#F7F8FA',
    dark: '#262626',
  }[theme],

  contrast: {
    light: '#323232',
    dark: '#f0f6fc',
  }[theme],

  textColor: {
    light: '#000000',
    dark: '#fff',
  }[theme],

  activeTintColor: {
    light: '#0275ce',
    dark: '#f0f6fc',
  }[theme],

  inactiveTintColor: {
    light: '#d0d0d0',
    dark: '#f0f6fc',
  }[theme],

  grayColor: {
    light: '#999999',
    dark: '#bbb',
  }[theme],
});

/**
 * https://material-ui.com/customization/palette/
 */
export { colors };
