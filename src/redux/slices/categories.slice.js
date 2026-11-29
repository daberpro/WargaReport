import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

const fetchCategoriesThunk = createAsyncThunk(
    "fetch/categories",
    async (payload, thunkApi) => {
        try {
            const raw = await fetch("/data/categories.json");
            const cooked = await raw.json();
            return cooked;
        } catch (err) {
            return thunkApi.rejectWithValue(err.message);
        }
    },
    {
        condition(payload, thunkApi) {
            return thunkApi.getState().categories.categories.length <= 0;
        },
    },
);

const categoriesSlice = createSlice({
    name: "categories",
    initialState: {
        categories: [], // categoryType[]
        normalizeCategoriesById: {},
        normalizeCategoriesBySLAId: {},
        info: {
            isLoading: false,
            isFulfilled: false,
            errorMessage: null,
        },
    },
    reducers: {
        normalizeCategoryUpdateById(prevState, { payload }) {
            return {
                ...prevState,
                normalizeCategoriesById: {
                    ...prevState.normalizeCategoriesById,
                    [payload.id]: {
                        ...prevState.normalizeCategoriesById[payload.id],
                        ...payload,
                    },
                },
                normalizeCategoriesBySLAId: {
                    ...prevState.normalizeCategoriesBySLAId,
                    [payload.SLAId]: prevState.normalizeCategoriesBySLAId[payload.SLAId].map((d) => {
                        if (d.SLAId == payload.SLAId) {
                            return payload;
                        }
                        return d;
                    })
                }
            };
        },
        normalizeCategories(prevState, { payload }) {
            if (Object.keys(prevState.normalizeCategoriesById).length === 0) {
                const normalizeById = prevState.categories.reduce(
                    (acc, data) => {
                        acc[data.id] = data;
                        return acc;
                    },
                    {},
                );

                const normalizeBySLAId = {};
                prevState.categories.forEach((d) => {
                    if (!Array.isArray(normalizeBySLAId[d.SLAId])) {
                        normalizeBySLAId[d.SLAId] = [d];
                        return;
                    }
                    normalizeBySLAId[d.SLAId].push(d);
                });

                return {
                    ...prevState,
                    normalizeCategoriesById: normalizeById,
                    normalizeCategoriesBySLAId: normalizeBySLAId
                };
            }

            if (!payload) return prevState;

            return {
                ...prevState,
                normalizeCategoriesById: {
                    ...prevState.normalizeCategoriesById,
                    [payload.id]: {
                        ...payload,
                    },
                },
            };
        },
        addCategory(prevState, { payload }) {
            return {
                ...prevState,
                categories: [...prevState.categories, payload],
            };
        },
        updateCategory(prevState, { payload }) {
            return {
                ...prevState,
                categories: prevState.categories.map((d) => {
                    if (d.id == payload.id) {
                        return { ...d, ...payload };
                    }
                    return d;
                }),
            };
        },
    },
    extraReducers(builder) {
        return builder.addAsyncThunk(fetchCategoriesThunk, {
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
                    categories: payload,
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

export const categoriesActions = {
    ...categoriesSlice.actions,
    fetchCategoriesThunk,
};
export default categoriesSlice.reducer;
