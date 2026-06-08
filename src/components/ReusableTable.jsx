export default function ReusableTable({
  columns,
  data
}) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map((col,index) => (
            <th key={index}>
              {col}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row,index) => (
          <tr key={index}>
            {Object.values(row).map(
              (value,i) => (
                <td key={i}>
                  {value}
                </td>
              )
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}