import React from "react";
import TermSelect from "./TermSelect"
import GradeSummary from "./GradeSummary"

const GradeHeader = () => {
  return (
    <div>
        <TermSelect/>
        <GradeSummary/>
    </div>
  )
}

export default GradeHeader