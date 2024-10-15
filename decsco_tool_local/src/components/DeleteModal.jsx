import React, { useState, useEffect } from 'react';
import TaskCardView from './TaskCardView';
import TaskCardDetails from './TaskCardDetails';
import './DeleteModal.css';

const DeleteModal = ({ staff, onConfirm, onCancel }) => {
  const [assignedTasks, setAssignedTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isTaskDetailsOpen, setIsTaskDetailsOpen] = useState(false);

  useEffect(() => {
    loadAssignedTasks();
  }, [staff]);

  const loadAssignedTasks = () => {
    const storedSprints = JSON.parse(localStorage.getItem('sprints')) || [];
    const productTasks = JSON.parse(localStorage.getItem('tasks')) || [];

    let tasks = [];

    // Check sprint tasks
    storedSprints.forEach(sprint => {
      const sprintTasks = sprint.tasks || [];
      tasks = tasks.concat(sprintTasks.filter(task => task.personInCharge === staff.username)
        .map(task => ({ ...task, sprintId: sprint.id })));
    });

    // Check product backlog tasks
    tasks = tasks.concat(productTasks.filter(task => task.personInCharge === staff.username));

    setAssignedTasks(tasks);
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setIsTaskDetailsOpen(true);
  };
};