import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { PropertyService } from "@/app/services/property-service";

// ---------- ASYNC THUNKS ----------

// Fetch all properties
export const fetchProperties = createAsyncThunk(
  "properties/fetchAll",
  async () => {
    const res = await PropertyService.getProperties();
    // console.log("res",res.data);
    
    return res.data;
  }
);

// select property by id
export const selectPropertyById = (state: any, id: number) =>
  state.properties.list.find((p: any) => p.id === id);


// Create new property
export const createProperty = createAsyncThunk(
  "properties/create",
  async (property: any) => {
    const response = await PropertyService.createProperty(property);
    const created = await response.json();
    console.log(created.data);
    
    return created.data;
  }
);

// Update property
export const updatePropertyAsync = createAsyncThunk(
  "properties/update",
  async ({ id, data }: { id: number; data: any }) => {
    const response = await PropertyService.updateProperty(id, data);
    const updated = await response.json();
    return updated;
  }
);

// Delete property
export const deletePropertyAsync = createAsyncThunk(
  "properties/delete",
  async (id: number) => {
    await PropertyService.deleteProperty(id);
    return id;
  }
);

// ---------- SLICE ----------

const propertySlice = createSlice({
  name: "properties",
  initialState: {
    list: [] as any[],
    loading: false,
    error: null as string | null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchProperties.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchProperties.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load properties";
      })

      // Create
      .addCase(createProperty.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })

      // Update
      .addCase(updatePropertyAsync.fulfilled, (state, action) => {
        state.list = state.list.map((item) =>
          item.id === action.payload.id ? action.payload : item
        );
      })

      // Delete
      .addCase(deletePropertyAsync.fulfilled, (state, action) => {
        state.list = state.list.filter((p) => p.id !== action.payload);
      });
  },
});

export default propertySlice.reducer;
