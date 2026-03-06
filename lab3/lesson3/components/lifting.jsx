import React, { useState } from "react";

// --- COMPONENT E (Đích đến cuối cùng) ---
const ComponentE = ({ value, onChange }) => {
  return (
    <div style={{ padding: '10px', border: '1px solid red' }}>
      <p>Component E (Con út)</p>
      <input 
        type="range" 
        min="0" max="100" 
        value={value} 
        onChange={(e) => onChange(e.target.value)} 
      />
      <span>{value}%</span>
    </div>
  );
};

// --- CÁC CẤP TRUNG GIAN (Người vận chuyển) ---
const ComponentD = (props) => (
  <div style={{ padding: '10px', border: '1px solid gray' }}>
    <p>Component D</p>
    <ComponentE value={props.val} onChange={props.onChg} />
  </div>
);

const ComponentC = (props) => (
  <div style={{ padding: '10px', border: '1px solid gray' }}>
    <p>Component C</p>
    <ComponentD val={props.v} onChg={props.oc} />
  </div>
);

const ComponentB = (props) => (
  <div style={{ padding: '10px', border: '1px solid gray' }}>
    <p>Component B</p>
    <ComponentC v={props.data} oc={props.handle} />
  </div>
);

// --- COMPONENT A (Gốc - Nơi giữ State) ---
export default ComponentB