// import { useState } from 'react';
import './Feature.css';
import Task from './../tasks/Task'

export default function Features({ tasks, fetchTask }){

    
    // const[loading, setLoading] = useState(false);
    // const[task,setTask] = useState([]);
    // const[errMsg, setErrMsg] = useState(null); 

    // async function fetchTask(){
    //     try{
    //         setLoading(true);
    //         const response = await axios.get('http://127.0.0.1:8000/tasklist/');
    //         console.log("Result ==== ",response.data)

    //         if(response?.data && response?.data.length>0){
    //                 setTask(response.data);
    //                 setLoading(false);
    //                 setErrMsg('');
    //         }else{
    //             setTask([]);
    //             setLoading(true);
    //             setErrMsg('')
    //         }
    //     }catch(e){
    //         console.log(e);
    //         setErrMsg("Some Error Occur");
    //     };
    // }

    // useEffect(()=>{
    //     fetchTask()
    
    // },[])


    return(
        <>
        <div className='todo__features section__padding'>
            <div className='todo__features-heading'>
                <h1 className='gradient__text'>Welcome to the land of unfinished business</h1>
            </div>
            <div className='todo__features-container'>
                 {
                    tasks.map((item, index)=>(
                        <Task title={item.title} id={item.id} fetchTask={fetchTask}/>
                    ))
                 }
             </div>

        </div>
        </>
    )
}