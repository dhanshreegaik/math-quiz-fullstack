
import React, { useEffect, useState } from "react";
import API from "./api";

export default function Results(){
  const [rows, setRows] = useState([]);

  useEffect(()=>{
    API.getResults().then(setRows);
  },[]);

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>🏆 Recent Results</h2>
      {rows.length===0 ? <p>No results yet.</p> : (
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%", borderCollapse:"collapse"}}>
            <thead>
              <tr>
                <th align="left">Player</th>
                <th>Score</th>
                <th>Total</th>
                <th>Accuracy</th>
                <th>Duration</th>
                <th align="left">When</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r=> (
                <tr key={r.id} style={{borderTop:"1px solid rgba(255,255,255,0.2)"}}>
                  <td>{r.player_name}</td>
                  <td align="center">{r.score}</td>
                  <td align="center">{r.total}</td>
                  <td align="center">{Math.round(r.accuracy)}%</td>
                  <td align="center">{r.duration_sec}s</td>
                  <td>{new Date(r.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
