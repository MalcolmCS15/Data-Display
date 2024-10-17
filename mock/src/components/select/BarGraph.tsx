import { useState } from "react";
import "../../styles/main.css";

interface BarGraphProps {
  isData: boolean;
  dataset: (string | number)[][];
}

export function BarGraph({ isData, dataset }: BarGraphProps) {
  const [isTableView, setIsTableView] = useState<boolean>(true);
  const [xAxis, setXAxis] = useState<string>("");
  const [yAxis, setYAxis] = useState<string>("");

  const headers = dataset.length > 0 ? dataset[0].map(String) : [];

  const handleButtonClick = () => {
    setIsTableView((prevIsTableView) => {
      const newIsTableView = !prevIsTableView;

      if (!newIsTableView && headers.length >= 2) {
        setXAxis(headers[0]);
        setYAxis(headers[1]);
      }

      return newIsTableView;
    });
  };

  const handleXAxisChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setXAxis(event.target.value);
  };

  const handleYAxisChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setYAxis(event.target.value);
  };

  return (
    <div className="bar-graph">
      {isData ? (
        <>
          <button onClick={handleButtonClick}>
            {isTableView ? "See as Bar Chart" : "See as Table"}
          </button>

          {!isTableView && headers.length > 0 && (
            <div className="axis-selectors">
              <div>
                <label htmlFor="x-axis-select">X Axis:</label>
                <select
                  id="x-axis-select"
                  value={xAxis}
                  onChange={handleXAxisChange}
                >
                  {headers.map((header, idx) => (
                    <option key={`x-axis-${idx}`} value={header}>
                      {header}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="y-axis-select">Y Axis:</label>
                <select
                  id="y-axis-select"
                  value={yAxis}
                  onChange={handleYAxisChange}
                >
                  {headers.map((header, idx) => (
                    <option key={`y-axis-${idx}`} value={header}>
                      {header}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {isTableView ? (
            <div className="dataset-display">
              <table className="dataset-table">
                <thead>
                  <tr>
                    {headers.map((header, idx) => (
                      <th key={`header-${idx}`}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dataset.slice(1).map((row, rowIndex) => (
                    <tr key={`row-${rowIndex}`}>
                      {row.map((cell, cellIndex) => (
                        <td key={`cell-${rowIndex}-${cellIndex}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div>
              {/* Placeholder for Bar Chart View */}
              Bar Chart View
            </div>
          )}
        </>
      ) : (
        "No data"
      )}
    </div>
  );
}
