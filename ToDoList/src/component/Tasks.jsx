import { useState } from "react";

const Tasks = () => {
    const [task, setTask] = useState("");
    
   
    const [taskList, setTaskList] = useState([
        { text: "Calibrate Physics Lab Experiment", priority: "Urgent" },
        { text: "Review SQL Database Relationships", priority: "Backlog" }
    ]);

   
    const [priority, setPriority] = useState("Urgent");

    const handleAddTask = () => {
        if (task.trim() === "") return;
        
        
        const newTaskObject = { text: task, priority: priority };
        setTaskList([...taskList, newTaskObject]); 
        
        setTask(""); 
    };

    return (
        <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
            <h2>Engineering Task Matrix</h2>
            
            <div style={{ marginBottom: "20px" }}>
                <input 
                    value={task} 
                    onChange={(e) => setTask(e.target.value)} 
                    placeholder="Enter task name..."
                />

            
                <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ marginLeft: "10px" }}>
                    <option value="Urgent">⚠️ Urgent</option>
                    <option value="Backlog">📁 Backlog</option>
                </select>

                <button onClick={handleAddTask} style={{ marginLeft: "10px" }}>Add Task</button>
            </div>

           
            <div style={{ display: "flex", gap: "40px" }}>
                
              
                <div style={{ flex: 1, background: "#fee2e2", padding: "15px", borderRadius: "8px" }}>
                    <h3>⚠️ Urgent & Important</h3>
                    <ul>
                        {taskList
                            .filter((item) => item.priority === "Urgent")
                            .map((item, index) => <li key={index}>{item.text}</li>)
                        }
                    </ul>
                </div>
                <div style={{ flex: 1, background: "#f1f5f9", padding: "15px", borderRadius: "8px" }}>
                    <h3>📁 Backlog / Later</h3>
                    <ul>
                        {taskList
                            .filter((item) => item.priority === "Backlog")
                            .map((item, index) => <li key={index}>{item.text}</li>)
                        }
                    </ul>
                </div>

            </div>
        </div>
    );
};

export default Tasks;