import {initializeApp} from 'firebase/app'
import {getDatabase,ref,push,onValue,remove} from 'firebase/database'

import './App.css'
import React from 'react'
import { nanoid } from 'nanoid'

const appSettings={
  databaseURL:"https://mytodolist-abaad-default-rtdb.firebaseio.com/"
}

const app=initializeApp(appSettings)
const database=getDatabase(app)
const TasksDb= ref(database,'TasksDb');

function App() {
 const [task,setTask]=React.useState("")
 const [isDark,setIsDark]=React.useState(()=>{
  try{
   const theme=localStorage.getItem('themeKey')
   return theme? JSON.parse(theme):false
  }

  catch{
    return false
  }
 
 })
 const [taskList,setTaskList]=React.useState([])

 React.useEffect(()=>{
  try{
  localStorage.setItem('themeKey',JSON.stringify(isDark))
  }

  catch(error){
    console.log(`there was an error,use this information to troubleshoot ${error}`)
  }
  
 },[isDark])

 React.useEffect(()=>{
  try{
  onValue(TasksDb,(snapshot)=>{
  const data=snapshot.val()
    if(data){
      const tasksArchive=Object.entries(data)
      const formattedArchivedTasks=tasksArchive.map(archivedTask=>{
        return(
          {
            id:archivedTask[0],
          content: archivedTask[1]
          }
        )
      })
      setTaskList(prevTaskList=>[...formattedArchivedTasks])
    }

    else{
      setTaskList([])
    }
  })
  }
 catch(error){
  return []
 }
 },[])
   function createNewTask(formData){
      const newTask=formData.get("new-task")
      if(newTask){
        const newTaskRef= push(TasksDb,newTask)
      setTaskList(prev=>[...prev,{content:newTask,id:newTaskRef.key}])
     
      }
    }
  
    function deleteTask(taskId){
      setTaskList(PrevList=>PrevList.filter(task=>taskId!==task.id))
      remove(ref(database, `TasksDb/${taskId}`))

    }

    function setTheme(){
    setIsDark(prevStatus=>!prevStatus)
    }

  return (

   
    <div className={` flex relative  flex-col items-center content-center mt-[] overflow-y-auto ${isDark?'bg-black':'bg-blue-300' }  mw-screen h-screen pt-[20vh] `}>
    <div  className=' track cursor-pointer absolute bg-blue-800 p-1 w-20 h-10 text-center rounded-s-full rounded-e-full right-6 top-5'>
      <div className='bg-blue-200 thumb w-[50%] h-[100%] rounded-[99px]'
      onClick={setTheme}
      ></div>
      </div>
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
