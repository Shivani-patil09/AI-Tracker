import {
  initialize,
  requestPermission,
  getGrantedPermissions,
  readRecords,
} from 'react-native-health-connect';

export async function initializeHealthConnect() {
  const initialized = await initialize();

  if (!initialized) {
    throw new Error('Health Connect initialization failed');
  }

  return true;
}

export async function requestHealthConnectPermissions() {
  return requestPermission([
    {
      accessType: 'read',
      recordType: 'Steps',
    },
    {
      accessType: 'read',
      recordType: 'ExerciseSession',
    },
    {
      accessType: 'read',
      recordType: 'BackgroundAccessPermission',
    },
      {
    accessType: 'read',
    recordType: 'Distance',
    },
  ]);
}

export async function getHealthConnectPermissions() {
  return getGrantedPermissions();
}

export async function getRecentSteps() {
  const now = new Date();

  const start = new Date();
  start.setDate(start.getDate() - 7);

  const result = await readRecords('Steps', {
    timeRangeFilter: {
      operator: 'between',
      startTime: start.toISOString(),
      endTime: now.toISOString(),
    },
  });

  return result.records;
}

export async function getRecentDistance() {
  const now = new Date();

  const start = new Date();
  start.setDate(start.getDate() - 7);

  const result = await readRecords('Distance', {
    timeRangeFilter: {
      operator: 'between',
      startTime: start.toISOString(),
      endTime: now.toISOString(),
    },
  });

  return result.records;
}

export async function getRecentExercises() {
  const now = new Date();

  const startOfDay = new Date();
  startOfDay.setDate(startOfDay.getDate() - 7);

  const result = await readRecords('ExerciseSession', {
    timeRangeFilter: {
      operator: 'between',
      startTime: startOfDay.toISOString(),
      endTime: now.toISOString(),
    },
  });

  return result.records;
}