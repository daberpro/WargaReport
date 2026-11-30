import { createSlice } from "@reduxjs/toolkit";

const officerSlice = createSlice({
    name: "officers",
    initialState: {
        officers: [], // officerType[]
        normalizeOfficersById: {},
    },
    reducers: {
        normalizeOfficerUpdateById(prevState, { payload }) {
            return {
                ...prevState,
                normalizeOfficersById: {
                    ...prevState.normalizeOfficersById,
                    [payload.userId]: {
                        ...prevState.normalizeOfficersById[payload.userId],
                        ...payload,
                    },
                },
            };
        },
        normalizeOfficers(prevState, { payload }) {
            if (Object.keys(prevState.normalizeOfficersById).length === 0) {
                const normalizeById = prevState.officers.reduce((acc, data) => {
                    acc[data.userId] = data;
                    return acc;
                }, {});

                return {
                    ...prevState,
                    normalizeOfficersById: normalizeById,
                };
            }

            if (!payload) return prevState;

            return {
                ...prevState,
                normalizeOfficersById: {
                    ...prevState.normalizeOfficersById,
                    [payload.userId]: {
                        ...payload,
                    },
                },
            };
        },
        addNewOfficer(prevState, { payload }) {
            return {
                ...prevState,
                officers: [...prevState.officers, payload],
            };
        },
        updateOfficer(prevState, { payload }) {
            return {
                ...prevState,
                officers: prevState.officers.map((d) => {
                    if (d.id == payload.id) {
                        return { ...d, ...payload };
                    }
                    return d;
                }),
            };
        },
    },
});

export const officersActions = officerSlice.actions;
export default officerSlice.reducer;
