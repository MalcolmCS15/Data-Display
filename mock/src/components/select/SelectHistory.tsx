import "../../styles/main.css";
import { histEntry } from "./Select";

/**
 * A interface for the props that are passed into SelectHistory.
 *
 * @params
 * history: an array holding the history entries that are to be
 *  outputted to the end-user in the main output area
 */
interface SelectHistoryProps {
  data: (string | number)[][];

}

/**
 * Builds a SelectHistory component that displays the output area according
 *  to any commands inputted by the user.
 *
 * @param props the history entries (see SelectHistoryProps for more details)
 * @returns JSX that will print a tabular view of the passed in data
 */
export function SelectHistory({ data }: SelectHistoryProps) {
  if (!data || data.length === 0) {
    return <div>Select Data Below.</div>;
  }

  const headers = data[0];
  const rows = data.slice(1);

  return (
    <div className="select-history" aria-label="select history">
      <table>
        <thead>
          <tr>
            {headers.map((header, idx) => (
              <th key={`header-${idx}`}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={`row-${idx}`}>
              {row.map((cell, cellIdx) => (
                <td key={`cell-${idx}-${cellIdx}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
