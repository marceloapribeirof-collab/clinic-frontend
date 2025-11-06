import React, {useEffect, useState, useMemo} from 'react'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'
const API = import.meta.env.VITE_API_URL||'http://localhost:4000'
export default function ClinicDashboard(){
  const [patients,setPatients]=useState([])
  const [sessions,setSessions]=useState([])
  useEffect(()=>{ fetchData() },[])
  async function fetchData(){
    const token = localStorage.getItem('token')
    const pts = await axios.get(API + '/api/patients', { headers:{ Authorization:`Bearer ${token}` } })
    const ss = await axios.get(API + '/api/sessions', { headers:{ Authorization:`Bearer ${token}` } })
    setPatients(pts.data)
    setSessions(ss.data)
  }
  const kpi = useMemo(()=>{
    const total = patients.length
    const revenue = sessions.reduce((a,b)=>a+(b.price?Number(b.price):0),0)
    const avgSat = (patients.reduce((a,b)=>a+(b.satisfaction||0),0) / (patients.length||1)).toFixed(1)
    return { total, revenue, avgSat }
  },[patients,sessions])
  return (
    <div className="container">
      <header>
        <h1>Clínica — Painel</h1>
        <div>
          <button onClick={()=>{ localStorage.removeItem('token'); window.location.href='/login' }}>Sair</button>
        </div>
      </header>
      <main>
        <section className="kpis">
          <div className="card"><div>Pacientes</div><div className="big">{kpi.total}</div></div>
          <div className="card"><div>Faturamento</div><div className="big">R$ {kpi.revenue}</div></div>
          <div className="card"><div>Média Satisfação</div><div className="big">{kpi.avgSat}</div></div>
        </section>
        <section className="charts">
          <div className="chart card">
            <h3>Faturamento (últimos registros)</h3>
            <div style={{width:'100%',height:220}}>
              <ResponsiveContainer>
                <LineChart data={sessions.slice(-12).map(s=>({date:new Date(s.date).toLocaleDateString(), price: s.price || 0}))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="price" stroke="#8884d8" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card">
            <h3>Pacientes</h3>
            <ul>
              {patients.map(p=> <li key={p.id}>{p.name} - {p.phone}</li>)}
            </ul>
          </div>
        </section>
      </main>
    </div>
  )
}
