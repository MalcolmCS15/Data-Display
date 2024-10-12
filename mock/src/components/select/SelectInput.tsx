import { Dispatch, SetStateAction, useState } from "react";
import "../../styles/main.css";
import { histEntry } from "./Select";
import { datasets } from "../../mockedJson";

/**
 * A interface for SelectInput.
 *
 * @params
 * data: the array storing the data
 * setData: function to load new data to the data array
 */
interface SelectInputProps {
  data: Array<histEntry>;
  setData: Dispatch<SetStateAction<Array<histEntry>>>;
}

type DatasetKey = keyof typeof datasets;

//This selects the input of the dropdown menu, returning a
export function SelectInput({
  setSelectedDataset,
}: {
  setSelectedDataset: (data: (string | number)[][]) => void;
}) {
  const datasetKeys = Object.keys(datasets) as DatasetKey[];

  const [selectedOption, setSelectedOption] = useState<DatasetKey>(
    datasetKeys[0]
  );

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(event.target.value as DatasetKey);
  };

  const handleSubmit = () => {
    const data = datasets[selectedOption];
    setSelectedDataset(data);
  };

  return (
    <div className="select-input">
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
