import React from 'react';
import { Card, Tag } from 'antd';
import { EditOutlined, FlagFilled, ClockCircleOutlined, PaperClipOutlined } from '@ant-design/icons';


const KanbanColumn = ({ status, tasks, users, flags, onEditTask }) => {
  return (
    <div className="column">
      <div className="column-header">
        <h3>{status.name} <span className="count">{tasks.length}</span></h3>
      </div>
      <div className="task-list">
        {tasks.map(task => {
          const user = users.find(u => u.userId === task.assignedTo);
          const flag = flags.find(f => f.flagId === task.flagId);
          
          return (
            <Card key={task.taskId} className="task-card">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h4>{task.title}</h4>
                <EditOutlined 
                  style={{ cursor: 'pointer', color: '#1890ff' }} 
                  onClick={() => onEditTask(task)} 
                />
              </div>
              <p className="desc">{task.description}</p>
              
              <div className="task-footer">
                <span className="user-name" style={{ fontWeight: 'bold' }}>{user?.name}</span>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FlagFilled style={{ color: flag?.color }} />
                    <span className="deadline">
                        <ClockCircleOutlined /> {new Date(task.deadline).toLocaleDateString('en-GB')}
                    </span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanColumn;