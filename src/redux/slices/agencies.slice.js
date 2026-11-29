import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const fetchAgenciesThunk = createAsyncThunk(
    "fetch/agencies",
    async (payload, thunkApi) => {
        try {
            const raw = await fetch("/data/agencies.json");
            const cooked = await raw.json();
            return cooked;
        } catch (err) {
            return thunkApi.rejectWithValue(err.message);
        }
    },
    {
        condition(payload, thunkApi) {
            return thunkApi.getState().agencies.agencies.length <= 0;
        },
    }
);

const agenciesSlice = createSlice({
    name: "agencies",
    initialState: {
        agencies: [], // agencyType[]
        normalizeAgenciesById: {},
        info: {
            isLoading: false,
            isFulfilled: false,
            errorMessage: null,
        },
    },
    reducers: {
        normalizeAgencyUpdateById(prevState, { payload }) {
            return {
                ...prevState,
                normalizeAgenciesById: {
                    ...prevState.normalizeAgenciesById,
                    [payload.id]: {
                        ...prevState.normalizeAgenciesById[payload.id],
                        ...payload,
                    },
                },
            };
        },
        normalizeAgencies(prevState, { payload }) {
            if (Object.keys(prevState.normalizeAgenciesById).length === 0) {
                const normalizeById = prevState.agencies.reduce((acc, data) => {
                    acc[data.id] = data;
                    return acc;
                }, {});

                return {
                    ...prevState,
                    normalizeAgenciesById: normalizeById,
                };
            }

            if (!payload) return prevState;

            return {
                ...prevState,
                normalizeAgenciesById: {
                    ...prevState.normalizeAgenciesById,
                    [payload.id]: {
                        ...payload,
                    },
                },
            };
        },
        addNewAgency(prevState, { payload }) {
            return {
                ...prevState,
                agencies: [...prevState.agencies, payload],
            };
        },
        updateNewAgency(prevState, { payload }) {
            return {
                ...prevState,
                agencies: prevState.agencies.map((d) => {
                    if (d.id == payload.id) {
                        return { ...d, ...payload };
                    }
                    return d;
                }),
            };
        },
    },
    extraReducers(builder) {
        return builder.addAsyncThunk(fetchAgenciesThunk, {
            pending(prevState) {
                return {
                    ...prevState,
                    info: {
                        ...prevState.info,
                        isLoading: true,
                        isFulfilled: false,
                        errorMessage: null,
                    },
                };
            },
            fulfilled(prevState, { payload }) {
                return {
                    ...prevState,
                    agencies: payload,
                    info: {
                        ...prevState.info,
                        isLoading: false,
                        isFulfilled: true,
                    },
                };
            },
            rejected(prevState, { payload }) {
                return {
                    ...prevState,
                    info: {
                        ...prevState.info,
                        isLoading: false,
                        errorMessage: payload,
                    },
                };
            },
        });
    },
});

export const agenciesActions = {
    ...agenciesSlice.actions,
    fetchAgenciesThunk,
};
export default agenciesSlice.reducer;
