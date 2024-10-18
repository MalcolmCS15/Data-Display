import { useState } from "react";
import "../../styles/main.css";
import { SelectInput } from "./SelectInput";
import { LoadData } from "./LoadData";
import { BarGraph } from "./BarGraph";

/**
 * A histEntry interface to structure each single output stored in the main output area
 *
 * @params
 * data: the result of running the command; can be string or 2D array holding string
 */
export interface histEntry {
  data: string;
}

/**
 * A modal tab representing a note
 *
 * @params
 * id: an unique note id
 * title: the title of the note
 * content: main content of a note
 */
export interface Tab {
  id: number;
  title: string;
  content: string;
}

/**
 * Builds a Select component object that provides a dropdown to view current datasets available
 *
 * @returns A JSX element that includes a dropdown, after selection, display the dataset in tabular form
 *
 */
export function Select() {
  const [selectedDataset, setSelectedDataset] = useState<(string | number)[][]>(
    []
  );

  return (
    <div className="select-container">
      <SelectInput setSelectedDataset={setSelectedDataset} />
      {selectedDataset.length > 0 && (
        <BarGraph
          isData={selectedDataset.length > 0}
          dataset={selectedDataset}
        />
      )}
    </div>
  );
}
