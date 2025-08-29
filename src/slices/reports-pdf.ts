import type { PayloadAction } from '@reduxjs/toolkit';
import type { ReportsPDFComplete } from 'src/types/report-contributor-role';

import { createSlice } from '@reduxjs/toolkit';

interface ReportsPDFState {
  selected: ReportsPDFComplete;
}
const initialState: ReportsPDFState = {
  selected: {
  } as ReportsPDFComplete,
};

const reportsPDFSlice = createSlice({
  name: 'reportsPDF',
  initialState,
  reducers: {
    setReportPDFData: (state, action: PayloadAction<ReportsPDFComplete>) => {
      state.selected = action.payload;
    },
    clearReportPDFData: (state) => {
      state.selected = {
        filters: {
          role_id: 0,
          role_name: '',
          start_date: '',
          end_date: '',
        },
        contributors: [],
        generatedAt: '',
      };
    },
  },
});

export const { setReportPDFData, clearReportPDFData } = reportsPDFSlice.actions;
export default reportsPDFSlice.reducer;
