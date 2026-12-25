import { Box, CircularProgress, GlobalStyles } from "@mui/material";

import ResumeBuilderEditor from "./components/ResumeBuilderEditor";
import { resumeBuilderStyles, resumePrintStyles } from "./style";

import { useGetResumeQuery } from "@/services/resumeBuilderApi";

const ResumeBuilder = () => {
  const { data: response, isLoading, isError } = useGetResumeQuery();

  if (isLoading) {
    return (
      <Box sx={resumeBuilderStyles.loading}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <GlobalStyles styles={resumePrintStyles} />
      <ResumeBuilderEditor
        initialResume={response?.data}
        loadError={isError}
      />
    </>
  );
};

export default ResumeBuilder;
