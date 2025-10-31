import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { petService } from '@/services/petService';
import { PetState, PetFilters, PetFormData } from '@/types';
import toast from 'react-hot-toast';

const initialState: PetState = {
  list: [],
  selectedPet: null,
  total: 0,
  page: 1,
  limit: 12,
  loading: false,
  error: null,
};

export const fetchPets = createAsyncThunk(
  'pets/fetchAll',
  async ({ page, limit, filters }: { page?: number; limit?: number; filters?: PetFilters }, { rejectWithValue }) => {
    try {
      const response = await petService.getPets(page, limit, filters);
      console.log('__response i slice', response);
      
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch pets');
    }
  }
);

export const fetchPetById = createAsyncThunk(
  'pets/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      const pet = await petService.getPetById(id);
      return pet;
    } catch (error: any) {
      toast.error('Failed to fetch pet details');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const createPet = createAsyncThunk(
  'pets/create',
  async (petData: PetFormData, { rejectWithValue }) => {
    try {
      const pet = await petService.addPet(petData);
      toast.success('Pet added successfully!');
      return pet;
    } catch (error: any) {
      toast.error('Failed to add pet');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const updatePet = createAsyncThunk(
  'pets/update',
  async ({ id, data }: { id: string; data: Partial<PetFormData> }, { rejectWithValue }) => {
    try {
      const pet = await petService.updatePet(id, data);
      toast.success('Pet updated successfully!');
      return pet;
    } catch (error: any) {
      toast.error('Failed to update pet');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const deletePet = createAsyncThunk(
  'pets/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await petService.deletePet(id);
      toast.success('Pet deleted successfully!');
      return id;
    } catch (error: any) {
      toast.error('Failed to delete pet');
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

const petSlice = createSlice({
  name: 'pets',
  initialState,
  reducers: {
    clearSelectedPet: (state) => {
      state.selectedPet = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPets.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.items;
        state.total = action.payload.total;
        state.page = action.payload.page;
      })
      .addCase(fetchPets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchPetById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPetById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPet = action.payload;
      })
      .addCase(fetchPetById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createPet.fulfilled, (state, action) => {
        state.loading = false;
        state.list.unshift(action.payload);
      })
      .addCase(updatePet.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.list.findIndex((pet) => pet._id === action.payload._id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(deletePet.fulfilled, (state, action) => {
        state.loading = false;
        state.list = state.list.filter((pet) => pet._id !== action.payload);
      });
  },
});

export const { clearSelectedPet, clearError } = petSlice.actions;
export default petSlice.reducer;