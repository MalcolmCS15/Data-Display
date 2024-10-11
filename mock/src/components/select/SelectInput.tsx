import { Dispatch, SetStateAction, useState } from "react";
import "../../styles/main.css";
import { histEntry } from "./Select";
import { datasets } from "../../mockedJson";

/**
 * A interface for SelectInput.
 *
 * @params
 * history: the array storing all previous history entries
 * setHistory: function to add new history entry to history array
 */
interface SelectInputProps {
  history: Array<histEntry>;
  setHistory: Dispatch<SetStateAction<Array<histEntry>>>;
}

type DatasetKey = keyof typeof datasets;

export function SelectInput({ setSelectedDataset }: { setSelectedDataset: (data: (string | number)[][]) => void }) {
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
    <div className="dropdown-container">
      <select
        className="dropdown"
        name="dropdown"
        id="dropdown"
        aria-label="dropdown"
        value={selectedOption}
        onChange={handleChange}
      >
        {Object.keys(datasets).map((datasetName) => (
          <option key={datasetName} value={datasetName}>
            {datasetName}
          </option>
        ))}
      </select>
      <button onClick={handleSubmit}>Load</button>
    </div>
  );
}
