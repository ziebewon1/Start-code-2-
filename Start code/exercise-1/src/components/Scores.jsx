function Scores({ courseName, results }) {
  return (
    <>
      <main className="scores-container">
        <div className="scores">
          <h1>{courseName}</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
                {results.map((student, index) => (
                  <tr key={index}>
                    <td>{student.firstName}</td>
                    <td>{student.lastName}</td>
                    <td className={student.score < 50 ? "warning" : ""}>{student.score}</td>
                  </tr>
                ))}
             
            </tbody>
          </table>
          <div className="stats">
            <p>Average Score: {(results.reduce((sum, student) => sum + student.score, 0) / results.length || 0).toFixed(3)}</p>
            <p>Minimum Score: {results.reduce((min, student) => Math.min(min, student.score), Infinity) || 0}</p>
            <p>Maximum Score: {results.reduce((max, student) => Math.max(max, student.score), -Infinity) || 0}</p>
          </div>
        </div>
      </main>
    </>  
  );
}

export default Scores;
