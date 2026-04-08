import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../api/axios';

export const fetchIncidents = createAsyncThunk('incidents/fetchAll', async (_, thunkAPI) => {
  try {
    const response = await API.get('/incidents');
    return response.data.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data.message);
  }
});

export const createIncident = createAsyncThunk('incidents/create', async (incidentData, thunkAPI) => {
  try {
    const response = await API.post('/incidents', incidentData);
    return response.data.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response.data.message);
  }
});

const incidentSlice = createSlice({
  name: 'incidents',
  initialState: {
    incidents: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    addRealtimeIncident: (state, action) => {
      state.incidents.unshift(action.payload);
    },
    updateRealtimeIncident: (state, action) => {
      const index = state.incidents.findIndex(inc => inc._id === action.payload._id);
      if (index !== -1) state.incidents[index] = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchIncidents.pending, (state) => { state.isLoading = true; })
      .addCase(fetchIncidents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.incidents = action.payload;
      })
      .addCase(createIncident.fulfilled, (state, action) => {
        // Handled via socket mainly, but safe to add here too
      });
  },
});

export const { addRealtimeIncident, updateRealtimeIncident } = incidentSlice.actions;
export default incidentSlice.reducer;