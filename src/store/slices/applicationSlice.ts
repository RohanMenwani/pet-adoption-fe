import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { applicationService } from '@/services/applicationService';
import { ApplicationState, ApplicationFormData, ApplicationStatusUpdate } from '@/types';
import toast from 'react-hot-toast';

const initialState: ApplicationState = {
  userApplications: [],
  adminApplications: [],
  loading: false,
  error: null,
};

export const submitApplication = createAsyncThunk(
  'applications/submit',
  async (data: ApplicationFormData, { rejectWithValue }) => {
    try {
      const application = await applicationService.applyForPet(data);
      toast.success('Application submitted successfully!');
      return application;
    } catch (error: any) {
      toast.error('Failed to submit application');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const fetchUserApplications = createAsyncThunk(
  'applications/fetchUser',
  async (_, { rejectWithValue }) => {
    try {
      const applications = await applicationService.getUserApplications();
      console.log('__get applications', applications);
      
      return applications;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const fetchAllApplications = createAsyncThunk(
  'applications/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const applications = await applicationService.getAllApplications();
      return applications;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const updateApplicationStatus = createAsyncThunk(
  'applications/updateStatus',
  async (data: ApplicationStatusUpdate, { rejectWithValue }) => {
    try {
      const application = await applicationService.updateApplicationStatus(data);
      toast.success(`Application ${data.status}!`);
      return application;
    } catch (error: any) {
      toast.error('Failed to update application status');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

const applicationSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitApplication.fulfilled, (state, action) => {
        state.loading = false;
        state.userApplications.unshift(action.payload);
      })
      .addCase(fetchUserApplications.fulfilled, (state, action) => {
        state.loading = false;
        state.userApplications = action.payload;
      })
      .addCase(fetchAllApplications.fulfilled, (state, action) => {
        state.loading = false;
        state.adminApplications = action.payload;
      })
      .addCase(updateApplicationStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.adminApplications.findIndex(
          (app) => app._id === action.payload._id
        );
        if (index !== -1) {
          state.adminApplications[index] = action.payload;
        }
      });
  },
});

export const { clearError } = applicationSlice.actions;
export default applicationSlice.reducer;