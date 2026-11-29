import { createSlice } from "@reduxjs/toolkit";

const reportsSlice = createSlice({
    name: "reports",
    initialState: {
        reports: [], // reportType[]
        normalizeReportsById: {},
        normalizeReportsByUserId: {}
    },
    reducers: {
        normalizeReportUpdateByReportId(prevState, {payload}) {
            return {
                ...prevState,
                normalizeReportsById: {
                    ...prevState.normalizeReportsById,
                    [payload.id]: {
                        ...payload
                    },
                },
                normalizeReportsByUserId: {
                    ...prevState.normalizeReportsByUserId,
                    [payload.userId]: prevState.normalizeReportsByUserId[payload.userId].map((d) => {
                        if (d.id == payload.id) {
                            return payload;
                        }
                        return d;
                    }),
                }
            }
        },
        normalizeReports(prevState, { payload }) {

            if (Object.keys(prevState.normalizeReportsById).length == 0 && Object.keys(prevState.normalizeReportsByUserId).length == 0) {

                const normalizeByUserId = {};
                prevState.reports.forEach(d => {
                    if (!Array.isArray(normalizeByUserId[d.userId])) {
                        normalizeByUserId[d.userId] = [d];
                        return;
                    }
                    normalizeByUserId[d.userId].push(d);
                });

                const normalizeById = prevState.reports.reduce((acc, data) => {
                    acc[data.id] = data;
                    return acc;
                }, {});

                return {
                    ...prevState,
                    normalizeReportsByUserId: normalizeByUserId,
                    normalizeReportsById: normalizeById
                }
            }

            if (!payload) return prevState;

            return {
                ...prevState,
                normalizeReportsById: {
                    ...prevState.normalizeReportsById,
                    [payload.id]: {
                        ...payload
                    },
                },
                normalizeReportsByUserId: {
                    ...prevState.normalizeReportsByUserId,
                    [payload.userId]: [
                        ...prevState.normalizeReportsByUserId[payload.userId],
                        ...payload
                    ],
                }
            }
        },
        addReport(prevState, { payload }) {
            return {
                ...prevState,
                reports: [...prevState.reports, payload],
            };
        },
        updateReport(prevState, { payload }) {
            return {
                ...prevState,
                reports: prevState.reports.map((d) => {
                    if (d.id == payload.id) {
                        return { ...d, ...payload };
                    }
                    return d;
                }),
            };
        },
    },
});

export const reportsActions = reportsSlice.actions;
export default reportsSlice.reducer;
