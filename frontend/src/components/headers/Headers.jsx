import { useState } from 'react';
import './Headers.css';
import axios from 'axios';
import Task from './../tasks/Task';
import { toast } from 'react-toastify';

export default function Headers({onTaskSaved}){

   const [inputValue, setInputValue] = useState('')

     async function handleSave() {
        try {
            const task = inputValue.trim();
            if (!task) {
                throw new Error('Please enter a task');
            }

            console.log('Sending payload:', { title: task, description: '', status: 'pending' }); // Debug payload

            const response = await axios.post('http://127.0.0.1:8000/tasklist/', {
                title: task,
                description: '',
                status: 'pending'
            }, {
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            const savedTask = response.data; // Axios parses JSON automatically
            console.log('Task saved:', savedTask);
            setInputValue(''); // Clear input after successful save
            onTaskSaved();
            toast.success('Task created successfully!');
            
        } catch (e) {
            console.error('Error saving task:', e);
            console.log('Server response:', e.response?.data); // Log server error details
            toast.error('Error creating task: ' + (JSON.stringify(e.response?.data) || e.message));
        }
    }

    return(
        <>
        <div className='todo__header section__padding' id='home'>
            <div className='todo__header-content'>
                  <h1 className='gradient__text'>Organize Like a Boss, Procrastinate Like a Pro </h1>
            </div> 
            <div className='todo__header-content_input'>
                 <input type="text" placeholder='Type it before you forget it!' value={inputValue} onChange={(e)=> setInputValue(e.target.value)}/>
                 <button type='button' onClick={handleSave} id='ip'>Make It Official</button>
            </div>
            {/* <div className='todo__header-image'>
                    <img src="$" alt="Logo" />
            </div> */}
        </div>
        </>
    )
}