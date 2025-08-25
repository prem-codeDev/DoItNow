import { useState, useEffect } from 'react';
import './Task.css';
import axios from 'axios';
import bin from './../../assets/bin.png';
import edit from './../../assets/pen.png';
import checked from './../../assets/checked.png';
import Features from '../features/Features';
import { toast } from 'react-toastify';

export default function Task({title, id, fetchTask}){
 
   const [isEditing, setIsEditing] = useState(false);
   const [newTitle, setNewTitle ] = useState(title);
   const [isCompleted, setIsCompleted] = useState(false); 

    async function Delete(id) {
       try{
        await axios.delete(`http://127.0.0.1:8000/tasklist/${id}/`,{
          headers : {'content-Type':"application/json"},
        });
        await fetchTask(); 
        toast.error('Task deleted successfully!');
     }catch(error){
       toast.error('Error deleting task: ' + error);
     }
      
    }

      async function markAsCompleted(id) {
      try {
        await axios.put(`http://127.0.0.1:8000/tasklist/${id}/`, {
          title: newTitle,
          description: '',
          status: "completed", // ✅ update status in backend
        });
        toast.success('Task marked as completed!');
        setIsCompleted(true); // ✅ disable button locally
        await fetchTask();
      } catch (e) {
        toast.error('Error marking task as completed: ' + e);
      }
    }

    async function handleUpdate(id) {
      try{
        console.log('Updating task:', { id, title: newTitle, description: '', status: 'pending' });
        await axios.put(`http://127.0.0.1:8000/tasklist/${id}/`, {
           title : newTitle || title,
           description: '',
           status: isCompleted ? 'completed' : 'pending'
        },{
                headers: { 'Content-Type': 'application/json' },
            });
        toast.success('Task updated successfully!');
        setIsEditing(false);
        await fetchTask();
       
      }catch(e){
          toast.error('Error updating task: ' + e);
      }
    }

    

    return(
        <>
        <div className='todo__features-container_feature'>
           <div className='todo__features-container_feature-title'>
             <div />
              { isEditing ? (
                <input type="text" 
                value={newTitle} 
                autoFocus
                onChange={(e)=> setNewTitle(e.target.value)}
                onBlur={()=> handleUpdate(id)}
                onKeyDown={(e) =>{
                  if(e.key === 'Enter') handleUpdate(id);
                }}/>
              ):(
                 <h1 onClick={() => setIsEditing(true)} style={{cursor: 'pointer'}}>{title}</h1>
              )}
           </div>
           <div className='todo__features-container_feature-text'>
                 {/* delete */}
                <button type='button' onClick={()=> Delete(id)} > <img src={bin} alt="bin" /></button>
                <button type='button' onClick={()=> markAsCompleted(id)} disabled={isCompleted} 
                  style={{
                        opacity: isCompleted ? 0.5 : 1, // ✅ dim button when disabled
                        cursor: isCompleted ? "not-allowed" : "pointer",
                  }}> <img src={checked} alt="checked" /></button>
           </div>
        </div>
        </>
    )
}