import { useState } from "react";
import "../../styles/main.css";
import { datasets } from "../../mockedJson";

type DatasetKey = keyof typeof datasets;

interface SelectInputProps {
  setSelectedDataset: (data: (string | number)[][]) => void;
}

export function SelectInput({ setSelectedDataset }: SelectInputProps) {
  const datasetKeys = Object.keys(datasets) as DatasetKey[];
  const [selectedOption, setSelectedOption] = useState<DatasetKey>(datasetKeys[0]);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(event.target.value as DatasetKey);
  };

  const handleSubmit = () => {
    const data = datasets[selectedOption];
    setSelectedDataset(data);
  };

  return (
    <div className="select-input-container">
      <select
        className="dropdown"
        name="dropdown"
        id="dropdown"
        aria-label="dropdown"
        value={selectedOption}
        onChange={handleChange}
      >
        {datasetKeys.map((datasetName) => (
          <option key={datasetName} value={datasetName}>
            {datasetName}
          </option>
        ))}
      </select>
      <button className="submit-button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}
