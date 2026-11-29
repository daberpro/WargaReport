import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const fetchSLABenchmarkThunk = createAsyncThunk(
    "fetc/sla-benchmarks",
    async (payload, thunkApi) => {
        try {
            const raw = await fetch("/data/sla.benchmark.json");
            const cooked = await raw.json();
            return cooked;
        } catch (err) {
            return thunkApi.rejectWithValue(err.message);
        }
    },
    {
        condition(payload, api) {
            const items = api.getState().slaBenchmarks?.slaBenchmarks || [];
            return items.length <= 0;
        },
    },
);

const slaBenchmarkSlice = createSlice({
    name: "sla-benchmarks",
    initialState: {
        slaBenchmarks: [],
        normalizeSLABenchmarksById: {},
        info: {
            isLoading: false,
            isFulfilled: false,
            errorMessage: null,
        },
    },
    reducers: {
        normalizeSLABenchmarkUpdateById(prevState, { payload }) {
            return {
                ...prevState,
                normalizeSLABenchmarksById: {
                    ...prevState.normalizeSLABenchmarksById,
                    [payload.id]: {
                        ...prevState.normalizeSLABenchmarksById[payload.id],
                        ...payload,
                    },
                },
            };
        },
        normalizeSLABenchmarks(prevState, { payload }) {
            if (Object.keys(prevState.normalizeSLABenchmarksById).length === 0) {
                const normalizeById = prevState.slaBenchmarks.reduce((acc, data) => {
                    acc[data.id] = data;
                    return acc;
                }, {});

                return {
                    ...prevState,
                    normalizeSLABenchmarksById: normalizeById,
                };
            }

            if (!payload) return prevState;

            return {
                ...prevState,
                normalizeSLABenchmarksById: {
                    ...prevState.normalizeSLABenchmarksById,
                    [payload.id]: {
                        ...payload,
                    },
                },
            };
        },
        addSLABenchmark(prevState, { payload }) {
            return {
                ...prevState,
                slaBenchmarks: [...prevState.slaBenchmarks, payload],
            };
        },
        updateSLABenchmark(prevState, { payload }) {
            return {
                ...prevState,
                slaBenchmarks: prevState.slaBenchmarks.map((d) => {
                    if (d.id == payload.id) {
                        return { ...d, ...payload };
                    }
                    return d;
                }),
            };
        },
    },
    extraReducers(builder) {
        return builder.addAsyncThunk(fetchSLABenchmarkThunk, {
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
                    slaBenchmarks: payload,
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

export const slaBenchmarkActions = {
    ...slaBenchmarkSlice.actions,
    fetchSLABenchmarkThunk,
};
export default slaBenchmarkSlice.reducer;
