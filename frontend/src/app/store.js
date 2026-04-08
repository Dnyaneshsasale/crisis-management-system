import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import incidentReducer from '../features/incidents/incidentSlice';
import taskReducer from '../features/tasks/taskSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    incidents: incidentReducer,
    tasks: taskReducer,
  },
});