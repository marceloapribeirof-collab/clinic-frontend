import React, {useState} from 'react'
import axios from 'axios'
export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  async function submit(e){
    e.preventDefault()
    try{
      const res = await axios.post((import.meta.env.VITE_API_URL||'http://localhost:4000') + '/api/auth/login', { email, password })
      localStorage.setItem('token', res.data.token)
      window.location.href = '/'
    }catch(err){
      alert(err.response?.data?.message || 'Erro no login')
    }
  }
  return (
    <div className="wrap">
      <form className="card" onSubmit={submit}>
        <h2>Login</h2>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Senha" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Entrar</button>
      </form>
    </div>
  )
}
