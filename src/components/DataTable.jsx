import React, { createContext, useContext } from "react";

/**
 * COMPOUND COMPONENT PATTERN: DataTable
 * Demonstrates flexible and reusable table component with context
 * Usage: <DataTable><DataTable.Column /></DataTable>
 */

const DataTableContext = createContext();

function DataTable({ data, children }) {
  // Extract column configuration from children
  const columns = React.Children.map(children, (child) => {
    if (child.type === Column) {
      return {
        header: child.props.header,
        field: child.props.field,
        render: child.props.render,
      };
    }
    return null;
  }).filter(Boolean);

  return (
    <DataTableContext.Provider value={{ data, columns }}>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th key={idx}>{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  style={{ textAlign: "center", padding: "2rem" }}
                >
                  No data available
                </td>
              </tr>
            ) : (
              data.map((row, rowIdx) => (
                <tr key={row.id || rowIdx}>
                  {columns.map((col, colIdx) => (
                    <td key={colIdx}>
                      {col.render
                        ? col.render(row[col.field], row)
                        : row[col.field]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </DataTableContext.Provider>
  );
}

// Sub-component: Column configuration
function Column({ header, field, render }) {
  // This component doesn't render anything
  // It's only used for configuration
  return null;
}

// Attach Column as a static property
DataTable.Column = Column;

export default DataTable;
