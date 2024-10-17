import "chart.js/auto";
import { useState } from "react";
import "../../styles/main.css";

interface BarGraphProps {
  isData: boolean;
}

export function BarGraph({ isData }: BarGraphProps) {
  const [isTableView, setIsTableView] = useState<boolean>(true);

  const handleButtonClick = () => {
    setIsTableView((prevIsTableView) => !prevIsTableView);
  };

  return (
    <div className="bar-graph">
      {isData ? (
        <>
          <button onClick={handleButtonClick}>
            {isTableView ? "Bar Chart" : "Table"}
          </button>

          {/* Optional: Render content based on isTableView state */}
          {/* {isTableView ? (
            // Render your table component here
          ) : (
            // Render your bar chart component here
          )} */}
        </>
      ) : (
        "No data"
      )}
    </div>
  );
}
