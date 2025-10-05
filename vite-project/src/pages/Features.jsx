import React, { useState, useRef, useEffect } from "react";
import Calendar from "react-calendar";
import DatePicker from "react-datepicker";
import "react-calendar/dist/Calendar.css";
import "react-datepicker/dist/react-datepicker.css";
import "./PageStyles.css";

function Features() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("");
  const [newTask, setNewTask] = useState("");
  const [dueDate, setDueDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedTaskText, setEditedTaskText] = useState("");
  const inputRef = useRef(null);

  const handleAddTask = () => {
    if (newTask.trim()) {
      const newId = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
      setTasks([
        ...tasks,
        { id: newId, text: newTask, due: dueDate, done: false },
      ]);
      setNewTask("");
      setDueDate(new Date());
    }
  };

  const handleToggleDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleEditTask = (id, text) => {
    setEditingTaskId(id);
    setEditedTaskText(text);
  };

  const handleSaveTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editedTaskText } : task
      )
    );
    setEditingTaskId(null);
    setEditedTaskText("");
  };

  const handleClearDoneTasks = () => {
    setTasks(tasks.filter((task) => !task.done));
  };

  const handleInputChange = (e) => {
    setNewTask(e.target.value);
    const input = inputRef.current;
    input.style.height = "auto";
    input.style.height = `${input.scrollHeight}px`;
  };

  const filteredTasks = tasks.filter((task) =>
    task.text.toLowerCase().includes(filter.toLowerCase())
  );

  const tasksForSelectedDate = tasks.filter(
    (task) => task.due.toDateString() === selectedDate.toDateString()
  );

  return (
    <section className="page">
      <Header />
      <TaskForm
        newTask={newTask}
        dueDate={dueDate}
        inputRef={inputRef}
        handleInputChange={handleInputChange}
        handleAddTask={handleAddTask}
        setDueDate={setDueDate}
      />
      <SearchBar filter={filter} setFilter={setFilter} />
      <TaskList
        tasks={filteredTasks}
        editingTaskId={editingTaskId}
        editedTaskText={editedTaskText}
        handleToggleDone={handleToggleDone}
        handleEditTask={handleEditTask}
        handleSaveTask={handleSaveTask}
        handleDeleteTask={handleDeleteTask}
        setEditingTaskId={setEditingTaskId}
        setEditedTaskText={setEditedTaskText}
      />
      <TaskActions handleClearDoneTasks={handleClearDoneTasks} />
      <CalendarPreview
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />
      <TasksOnDate
        selectedDate={selectedDate}
        tasksForSelectedDate={tasksForSelectedDate}
      />
    </section>
  );
}

const Header = () => (
  <header className="header">
    <h1>Task Manager</h1>
    <p>Purpose: Manage tasks and schedule</p>
  </header>
);

const TaskForm = ({
  newTask,
  dueDate,
  inputRef,
  handleInputChange,
  handleAddTask,
  setDueDate,
}) => (
  <div className="task-form">
    <textarea
      ref={inputRef}
      className="task-input"
      placeholder="Add new task"
      value={newTask}
      onChange={handleInputChange}
      rows={1}
      style={{ overflow: "hidden", resize: "none" }}
    />
    <DatePicker
      selected={dueDate}
      onChange={(date) => setDueDate(date)}
      className="datepicker"
    />
    <button onClick={handleAddTask}>Add Task</button>
  </div>
);

const SearchBar = ({ filter, setFilter }) => (
  <div className="searchbar">
    <input
      type="text"
      placeholder="Search tasks"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    />
  </div>
);

const TaskList = ({
  tasks,
  editingTaskId,
  editedTaskText,
  handleToggleDone,
  handleEditTask,
  handleSaveTask,
  handleDeleteTask,
  setEditingTaskId,
  setEditedTaskText,
}) => (
  <ul className="task-list">
    {tasks.map((task) => (
      <li key={task.id} className={task.done ? "task done" : "task"}>
        {editingTaskId === task.id ? (
          <>
            <input
              type="text"
              value={editedTaskText}
              onChange={(e) => setEditedTaskText(e.target.value)}
            />
            <button onClick={() => handleSaveTask(task.id)}>Save</button>
            <button onClick={() => setEditingTaskId(null)}>Cancel</button>
          </>
        ) : (
          <>
            <span onClick={() => handleToggleDone(task.id)}>
              {task.text} (Due: {task.due.toLocaleDateString()})
            </span>
            <button
              className="edit-button"
              onClick={() => handleEditTask(task.id, task.text)}
            >
              Edit
            </button>
            <button
              className="delete-button"
              onClick={() => handleDeleteTask(task.id)}
            >
              Delete
            </button>
          </>
        )}
      </li>
    ))}
  </ul>
);

const TaskActions = ({ handleClearDoneTasks }) => (
  <div className="task-actions">
    <button onClick={handleClearDoneTasks}>Clear Completed Tasks</button>
  </div>
);

const CalendarPreview = ({ selectedDate, setSelectedDate }) => (
  <div className="calendar-preview">
    <h2>Calendar</h2>
    <Calendar
      value={selectedDate}
      onClickDay={(date) => setSelectedDate(date)}
    />
  </div>
);

const TasksOnDate = ({ selectedDate, tasksForSelectedDate }) => (
  <div className="tasks-on-date">
    <h2>Tasks for {selectedDate.toLocaleDateString()}</h2>
    <ul>
      {tasksForSelectedDate.length > 0 ? (
        tasksForSelectedDate.map((task) => (
          <li key={task.id}>
            {task.text} (Due: {task.due.toLocaleDateString()})
          </li>
        ))
      ) : (
        <p>No tasks for this date.</p>
      )}
    </ul>
  </div>
);

export default Features;
