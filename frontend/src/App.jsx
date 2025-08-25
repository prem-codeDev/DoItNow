import './App.css';
import { useState, useEffect } from 'react';
import Headers from './components/headers/Headers';
import Features from './components/features/Features';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';

function App() {
  const[loading, setLoading] = useState(false);
  const[errMsg, setErrMsg] = useState(null); 
  const [tasks, setTasks] = useState([]);


    async function fetchTask(){
        try{
            setLoading(true);
            const response = await axios.get('http://127.0.0.1:8000/tasklist/');
            console.log("Result ==== ",response.data)

            if(response?.data && response?.data.length>0){
                    setTasks(response.data);
                    setLoading(false);
                    setErrMsg('');
            }else{
                setTasks([]);
                setLoading(true);
                setErrMsg('')
            }
        }catch(e){
            console.log(e);
            setErrMsg("Some Error Occur");
        };
    }

    useEffect(()=>{
        fetchTask()
    
    },[])

  return (
    <>
    
      <Headers onTaskSaved={fetchTask}/>
      <Features tasks={tasks} fetchTask={fetchTask}/>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}

export default App
