import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import "../../styles/main.css";

interface BarGraphProps {
  isData: boolean;
  dataset: (string | number)[][];
}

export function BarGraph({ isData, dataset }: BarGraphProps) {
  const [isTableView, setIsTableView] = useState<boolean>(true);
  const [xAxis, setXAxis] = useState<string>("");
  const [yAxis, setYAxis] = useState<string>("");
  const [chartData, setChartData] = useState<any>(null);

  const headers = dataset.length > 0 ? dataset[0].map(String) : [];

  // Function to parse numeric values, including formatted ones like "$350,000", while ignoring non-numeric strings
  function parsePrice(value: string | number): number | null {
    if (typeof value === "number") {
      return value; // Return numeric values as is
    }

    // Clean value by removing $ and commas
    const cleanedValue = value.replace(/[$,]/g, "");
    const isNumeric =
      !isNaN(parseFloat(cleanedValue)) && isFinite(Number(cleanedValue));

    // Return number if it's valid, otherwise null
    return isNumeric ? parseFloat(cleanedValue) : null;
  }

  useEffect(() => {
    if (!isTableView && headers.length >= 2) {
      setXAxis((prev) => prev || headers[0]);
      setYAxis((prev) => prev || headers[1]);
    }
  }, [isTableView, headers]);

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
        const parsedValue = parsePrice(row[yAxisIndex]);

        // Return NaN for non-numeric values (which will later be filtered out)
        return parsedValue !== null ? parsedValue : NaN;
      });

      if (dataValues.every((value) => isNaN(value))) {
        setChartData(null); // If all values are NaN, no valid data for the chart
        return;
      }

      // Set chart data, filtering out NaN values
      setChartData({
        labels: labels,
        datasets: [
          {
            label: `${yAxis} vs ${xAxis}`,
            data: dataValues.filter((value) => !isNaN(value)), // Remove NaN values from dataset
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

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 20, // Set animation duration to 0.2 seconds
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
