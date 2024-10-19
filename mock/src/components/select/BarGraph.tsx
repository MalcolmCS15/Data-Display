import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import "../../styles/main.css";
import "chart.js/auto";

interface BarGraphProps {
  isData: boolean;
  dataset: (string | number)[][];
}

//function which sets up the bargraph
//takes in a boolean and dataset which says if there is data, and if so what it is
export function BarGraph({ isData, dataset }: BarGraphProps) {
  const [isTableView, setIsTableView] = useState<boolean>(true);
  const [xAxis, setXAxis] = useState<string>("");
  const [yAxis, setYAxis] = useState<string>("");
  const [chartData, setChartData] = useState<any>(null);
  const [numericHeaders, setNumericHeaders] = useState<string[]>([]);

  const headers = dataset.length > 0 ? dataset[0].map(String) : [];

  // Your provided parsePrice function
  function parsePrice(value: string | number): number {
    if (typeof value === "number") {
      return value;
    }
    const cleanedValue = value.replace(/[$,]/g, ""); // Remove $ and commas
    return Number(cleanedValue);
  }

  // Update getNumericHeaders to use parsePrice
  function getNumericHeaders(
    dataset: (string | number)[][],
    headers: string[]
  ): string[] {
    const numericHeaders: string[] = [];

    headers.forEach((header, index) => {
      const isNumericColumn = dataset.slice(1).every((row) => {
        const value = row[index];
        const numericValue = parsePrice(value);
        return !isNaN(numericValue);
      });

      if (isNumericColumn) {
        numericHeaders.push(header);
      }
    });

    return numericHeaders;
  }

  useEffect(() => {
    if (dataset.length > 1) {
      const numericHeadersList = getNumericHeaders(dataset, headers);
      setNumericHeaders(numericHeadersList);
    }
  }, [dataset, headers]);

  useEffect(() => {
    if (!isTableView && headers.length >= 2) {
      setXAxis((prev) => prev || headers[0]);
      setYAxis((prev) => prev || numericHeaders[0] || "");
    }
  }, [isTableView, headers, numericHeaders]);

  useEffect(() => {
    if (!isTableView && xAxis && yAxis) {
      const xAxisIndex = headers.indexOf(xAxis);
      const yAxisIndex = headers.indexOf(yAxis);

      if (xAxisIndex === -1 || yAxisIndex === -1) {
        setChartData(null);
        return;
      }

      const dataRows = dataset.slice(1);

      const labels = dataRows.map((row) => String(row[xAxisIndex]));
      const dataValues = dataRows.map((row) => {
        const value = row[yAxisIndex];
        const numericValue = parsePrice(value);
        return numericValue;
      });

      if (dataValues.some((value) => isNaN(value))) {
        setChartData(null);
        return;
      }

      setChartData({
        labels: labels,
        datasets: [
          {
            label: `${yAxis} vs ${xAxis}`,
            data: dataValues,
            backgroundColor: "rgba(255, 0, 0, 0.9)", // Red color
            hoverBackgroundColor: "rgba(255, 0, 0, 1)",
          },
        ],
      });
    }
  }, [isTableView, xAxis, yAxis, dataset, headers]);

  const handleButtonClick = () => {
    setIsTableView((prevIsTableView) => !prevIsTableView);
  };

  const handleXAxisChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setXAxis(event.target.value);
  };

  const handleYAxisChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setYAxis(event.target.value);
  };

  // Modified chartOptions to disable tooltips
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 0.1, // Keep your preferred animation duration
    },
    scales: {
      x: {
        title: {
          display: true,
          text: xAxis,
        },
      },
      y: {
        title: {
          display: true,
          text: yAxis,
        },
      },
    },
    plugins: {
      tooltip: {
        enabled: false, // Disable tooltips
      },
    },
  };

  return (
    <div className="bar-graph">
      {isData ? (
        <>
          <div className="view-toggle">
            <button onClick={handleButtonClick}>
              {isTableView ? "See as Bar Chart" : "See as Table"}
            </button>
          </div>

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
                  {numericHeaders.map((header, idx) => (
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
          ) : chartData ? (
            <div className="chart-container">
              <Bar data={chartData} options={chartOptions} />
            </div>
          ) : (
            <div>No valid numeric data available for the selected axes.</div>
          )}
        </>
      ) : (
        "No data"
      )}
    </div>
  );
}
