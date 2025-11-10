import { GlobalStyle } from './styles/global';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Form from './components/Form';
import Grid from './components/Grid';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';


function App() {
  const [users, setUsers] = useState([]);
  const [onEdit, setOnEdit] = useState(null);

  const getUsers = async () => {
    try {
      const res = await axios.get('http://localhost:8800');
      const data = res.data;
      setUsers(Array.isArray(data) ? data.sort((a,b) => a.id - b.id) : []);

    } catch (error) {
      console.log(error);
      setUsers([]);
    }
  };
  
  useEffect(() => {
    getUsers();
  }, [setUsers]);

  return (
    <>
      <div className='container'>
        <h2>USUÁRIOS</h2>
        <Form onEdit={onEdit} setOnEdit={setOnEdit} getUsers={getUsers}/>
        <Grid users={users} setOnEdit={setOnEdit} setUsers={setUsers}/>
      </div>
      <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
    </>
  );
}

export default App;