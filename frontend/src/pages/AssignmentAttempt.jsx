


// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import API from "../services/api";
// import Editor from "@monaco-editor/react";

// function AssignmentAttempt() {
//   const { id } = useParams();

//   const [assignment, setAssignment] = useState(null);
//   const [query, setQuery] = useState("");
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     API.get(`/assignments/${id}`)
//       .then(res => setAssignment(res.data))
//       .catch(err => console.error(err));
//   }, [id]);

//   const executeQuery = () => {
//     if (!query.trim()) {
//       setError("Query cannot be empty");
//       return;
//     }

//     setLoading(true);
//     setError(null);
//     setResult(null);

//     API.post("/execute", { query })
//       .then(res => {
//         setResult(res.data);
//       })
//       .catch(err => {
//         setError(err.response?.data?.error || "Something went wrong");
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   };

//   if (!assignment) return <div style={{ padding: "20px" }}>Loading...</div>;



// return (
//   <div className="assignment-page">
//     <div className="assignment-page__card">

//       <h2 className="assignment-page__title">
//         {assignment.title}
//       </h2>

//       <p className="assignment-page__description">
//         {assignment.description}
//       </p>

//       <div className="assignment-page__editor">
//         <Editor
//           height="250px"
//           defaultLanguage="sql"
//           theme="vs-dark"
//           value={query}
//           onChange={(value) => setQuery(value)}
//           options={{
//             minimap: { enabled: false },
//             fontSize: 14,
//             scrollBeyondLastLine: false,
//             automaticLayout: true,
//           }}
//         />
//       </div>

//       {error && (
//         <p className="assignment-page__error">
//           {error}
//         </p>
//       )}

//       <button
//         onClick={executeQuery}
//         disabled={loading}
//         className="assignment-page__btn"
//       >
//         {loading ? "Running..." : "Execute Query"}
//       </button>

//       {result && result.length > 0 && (
//         <div className="assignment-page__results">
//           <h3>Results</h3>

//           <table className="assignment-page__table">
//             <thead>
//               <tr>
//                 {Object.keys(result[0]).map((key) => (
//                   <th key={key}>{key}</th>
//                 ))}
//               </tr>
//             </thead>

//             <tbody>
//               {result.map((row, index) => (
//                 <tr key={index}>
//                   {Object.values(row).map((value, i) => (
//                     <td key={i}>{value}</td>
//                   ))}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {result && result.length === 0 && (
//         <p className="assignment-page__empty">
//           No results found.
//         </p>
//       )}

//     </div>
//   </div>
// );
// }

// export default AssignmentAttempt;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Editor from "@monaco-editor/react";

function AssignmentAttempt() {
  const { id } = useParams();

  const [assignment, setAssignment] = useState(null);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [hint, setHint] = useState(null);
  const [hintLoading, setHintLoading] = useState(false);

  useEffect(() => {
    API.get(`/assignments/${id}`)
      .then(res => setAssignment(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const executeQuery = async () => {
    if (!query.trim()) {
      setError("Query cannot be empty");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResult(null);

      const res = await API.post("/execute", { query });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const getHint = async () => {
    try {
      setHintLoading(true);
      setHint(null);

      const res = await API.post("/hint", {
        assignmentId: id,
        userQuery: query
      });

      setHint(res.data.hint);
    } catch (err) {
      setHint("Failed to generate hint");
    } finally {
      setHintLoading(false);
    }
  };

  if (!assignment) return <div>Loading...</div>;

  return (
    <div className="assignment-page">
      <div className="assignment-page__card">

        <h2 className="assignment-page__title">
          {assignment.title}
        </h2>

        <p className="assignment-page__description">
          {assignment.description}
        </p>

        <div className="assignment-page__editor">
          <Editor
            height="250px"
            defaultLanguage="sql"
            theme="vs-dark"
            value={query}
            onChange={(value) => setQuery(value || "")}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>

        {error && (
          <p className="assignment-page__error">
            {error}
          </p>
        )}

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={executeQuery}
            disabled={loading}
            className="assignment-page__btn"
          >
            {loading ? "Running..." : "Execute Query"}
          </button>

          <button
            onClick={getHint}
            disabled={hintLoading}
            className="assignment-page__hint-btn"
          >
            {hintLoading ? "Generating..." : "Get Hint"}
          </button>
        </div>

        {hint && (
          <div className="assignment-page__hint">
            <h4>Hint</h4>
            <p>{hint}</p>
          </div>
        )}

        {result && result.length > 0 && (
          <div className="assignment-page__results">
            <h3>Results</h3>

            <table className="assignment-page__table">
              <thead>
                <tr>
                  {Object.keys(result[0]).map((key) => (
                    <th key={key}>{key}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {result.map((row, index) => (
                  <tr key={index}>
                    {Object.values(row).map((value, i) => (
                      <td key={i}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {result && result.length === 0 && (
          <p className="assignment-page__empty">
            No results found.
          </p>
        )}

      </div>
    </div>
  );
}

export default AssignmentAttempt;