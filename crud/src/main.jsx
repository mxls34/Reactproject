import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Tabledata from './component/Table.jsx'
import Input from './component/input.jsx'
import Select from './component/Select.jsx'
import Nav from './component/Nav.jsx'
import Button from './component/Button.jsx'
import Submit from './component/Submit.jsx'

createRoot(document.getElementById('root')).render(
  <div>
    <Nav />
    <h1 style={{margin:100}}>Welcome to CRUD</h1>

    <form style={{ display: 'flex', marginLeft:100}}>
      <Input />
      <Select />
      <Button />
      <Submit />
    </form><br />

    <div style={{paddingLeft:100, paddingRight:200}}>
      <Tabledata />
    </div>

  </div>
)
