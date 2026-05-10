import React from "react";
import { PlusOutlined, EllipsisOutlined, EditOutlined, LinkOutlined, FlagOutlined, ClockCircleOutlined } from "@ant-design/icons";



const Todolist = ({taskStatus,flags,tasks, users},) => {

     return (
        
        <div className="column-info" style={{display: "grid", gridTemplateColumns:"repeat(4,1fr)", gridGap:"10px", padding:"20px"}}> 
            {taskStatus.map((status) => {
                const tasksInColumn = tasks.filter(t => t.statusId === status.statusId);
                return(

                <div key={status.statusId} className="infomation" style={{padding: "14px 20px", borderRadius:"8px", backgroundColor:"rgb(226, 233, 238)"}}>
                    <div  style={{display: "flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div className="inf-1" style={{display: "flex", alignItems:"center", justifyContent:"space-between", gap: "10px"}}>
                           <h2>{status.name}</h2>
                           <p style={{padding: "2px 4px", width: "30px", height:"30px", borderRadius:"50%", backgroundColor:"#999", textAlign:"center"}}>{tasksInColumn.length}</p>
                      </div>

                      <div className="inf-2" style={{display: "flex", gap: "10px"}}>
                           <PlusOutlined style={{padding: "2px 4px" ,width: "20px", height:"20px", borderRadius:"50%", backgroundColor:"#999"}}/>
                           <EllipsisOutlined style={{padding: "2px 4px",width: "20px", height:"20px", borderRadius:"50%", backgroundColor:"#999"}} />
                      </div>
                    </div>
                    
                    {tasksInColumn.map((task) => {
                             const assignedUser = users.find(u => u.userId === task.assignedTo);
                             const taskFlag = flags.find(f => f.flagId === task.flagId);
                        return(
                        <div key={task.taskId} style={{padding:"10px 14px", display: "flex", flexDirection:"column", gap:"20px"}}>
                            <div style={{backgroundColor:"#ffff", padding:" 10px 20px", borderRadius:"8px", display: "flex", flexDirection:"column", gap:"10px"}}>
                              <div style={{display: "flex", alignItems:"center", justifyContent:"space-between", gap: "10px"}}>
                                   <h2>{task.title}</h2>
                                   <EditOutlined />
                              </div>

                              <div>{task.description}</div>

                              <div>{assignedUser ? assignedUser.name : "Unassigned"}</div>

                              <div style={{display: "flex", justifyContent:"space-around", alignItems:"center"}}>
                                  <div style={{display: "flex", justifyContent:"space-around", alignItems:"center", gap:"10px"}}>
                                    <LinkOutlined />
                                    <p>1</p>
                                  </div>

                                  <div>
                                     <FlagOutlined style={{color: taskFlag ? taskFlag.color : "#ccc"} }/>
                                     
                                  </div>

                                  <div>
                                      <ClockCircleOutlined />
                                  </div>
                              </div>

                              </div>

                        </div>

                        )
                    })}
                       
                </div>
                )
            })}
        </div>

     )

}

export default Todolist