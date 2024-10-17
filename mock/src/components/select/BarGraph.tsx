import "chart.js/auto";
import { useState } from "react";
import "../../styles/main.css";

export function BarGraph({ isData }: { isData: boolean }) {
  return (
    <div className="bar-graph">
      {isData ? <button>Bar Graph</button> : "No data"}
    </div>
  );
}
