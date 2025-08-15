// Firebase Module Exports
// This file serves as the main entry point for all Firebase-related functionality

// Firebase configuration and services
export { default as app, auth, database as db } from './config';

// Firebase utility functions
export {
  // Client ID utilities
  getClientId,
  ensureClientId,
  isValidClientId,
  getGlobalClientId,
  getOrCreateClientId,
  generateClientId,
  
  // Data utilities
  getLocationData,
  getUserInfo,
  getDeviceType,
  generateRandomCredentials,
  getServerTimestamp,
  createRef,
  getDeviceInfo,
  getBrowserInfo,
  getVisitData,
  reportTyping
} from './utils';

// Custom hooks
export {
  useFirebaseClient
} from './useFirebaseClient';