
import React, { useMemo, useState } from "react";

export default function Skipped(){
  const [items, setItems] = useState(()=> JSON.parse(localStorage.getItem("skipped")||"[]"));

  function clearAll(){
    localStorage.removeItem("skipped");
    setItems([]);
  }

  if(items.length===0){
    return <div className="card"><h3>No skipped questions yet.</h3></div>;
  }

  return (
    <div className="card">
      <div className="row">
        <h2 style={{margin:0}}>📜 Skipped Questions</h2>
        <button className="action danger" onClick={clearAll}>Clear</button>
      </div>
      <ol>
        {items.map((q,i)=> (
          <li key={i} style={{margin:"10px 0"}}>
            <div className="question" style={{fontSize:18}}>{q.question}</div>
            <div className="meta">Answer: <strong>{q[`option_${q.correct_option}`]}</strong></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
