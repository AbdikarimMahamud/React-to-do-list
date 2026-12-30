
import './App.css'
import React from 'react'
import { nanoid } from 'nanoid'


function App() {
 const [task,setTask]=React.useState("")
 const [taskList,setTaskList]=React.useState(()=>{
   try{
    const saved=localStorage.getItem('taskArchive')
    return saved? JSON.parse(saved):[]
   }
   catch{
    return []
   }
 })

 React.useEffect(()=>{
  try{
  localStorage.setItem('taskArchive',JSON.stringify(taskList))
  }
 catch{

 }
 },[taskList])
   function createNewTask(formData){
      const newTask=formData.get("new-task")
      if(newTask){
      setTaskList(prev=>[...prev,{content:newTask,id:nanoid()}])
      }
    }
  
    function deleteTask(taskId){
      setTaskList(PrevList=>PrevList.filter(task=>taskId!==task.id))
    }

  return (

   
    <div className=' flex flex-col items-center content-center mt-[] bg-blue-300 mw-screen h-screen pt-[20vh] '>
   <form className='flex flex-row gap-[0.5rem]' action={createNewTask}>
    <input className=' outline-0 w-[20rem] h-[2.5rem] border-2 text-center placeholder:text-blue-200 border-red-950 rounded-s-xl rounded-e-xl' type="text" name='new-task' placeholder='Enter new task to add to your list' />
     <button className='text-[1.6rem] cursor-pointer'>➡️</button>
   </form>
   <div className="tasks ml-[-50px] mt-[2rem] flex flex-col gap-[0.5rem]">
    {taskList.map((task,index)=><div key={index}  className=' flex font-medium text-white  gap-4 task text-center justify-between min-w-[300px]  w-max p-2 bg-blue-700 '>{task.content} <span onClick={()=>deleteTask(task.id)} className='text-blue-950 cursor-pointer'>❌</span></div>)}
   
   </div>
    </div>
  )
}

export default App
