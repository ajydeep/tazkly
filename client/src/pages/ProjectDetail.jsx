import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Plus, Loader, Trash2, Users, ArrowLeft, X } from 'lucide-react';
import { projectAPI, taskAPI, dashboardAPI } from '../services/api';
import { useAuthStore } from '../store';

const statuses = ['todo', 'in_progress', 'done'];
const statusLabels = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
};
const MIN_DUE_DATE = '2000-01-01';
const MAX_DUE_DATE = '2100-12-31';

const priorityColors = {
  high: 'bg-neutral-200 text-neutral-900',
  medium: 'bg-emerald-100 text-emerald-800',
  low: 'bg-neutral-100 text-neutral-700',
};

export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddTask, setShowAddTask] = useState(false);
  const [showMembers, setShowMembers] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    assignedTo: '',
  });
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [memberRole, setMemberRole] = useState('member');
  const [error, setError] = useState('');
  const [memberMessage, setMemberMessage] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [memberSuggestions, setMemberSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  useEffect(() => {
    fetchProjectData();
  }, [projectId]);

  useEffect(() => {
    if (!showMembers || !isAdmin) {
      setMemberSuggestions([]);
      return;
    }

    let cancelled = false;
    setLoadingSuggestions(true);
    const timer = setTimeout(async () => {
      try {
        const response = await projectAPI.searchEligibleUsers(projectId, newMemberEmail);
        if (!cancelled) setMemberSuggestions(response.data.users || []);
      } catch (err) {
        if (!cancelled) setMemberSuggestions([]);
      } finally {
        if (!cancelled) setLoadingSuggestions(false);
      }
    }, 200);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [newMemberEmail, showMembers, isAdmin, projectId]);

  const fetchProjectData = async () => {
    setLoading(true);
    try {
      const [projectRes, tasksRes, statsRes] = await Promise.all([
        projectAPI.getProjectDetails(projectId),
        taskAPI.getTasks(projectId),
        dashboardAPI.getStats(projectId),
      ]);

      setProject(projectRes.data.project);
      setTasks(tasksRes.data.tasks);
      setStats(statsRes.data.stats);

      const userMember = projectRes.data.project.members.find((m) => m.user.id === user?.id);
      setIsAdmin(userMember?.role === 'admin');
    } catch (err) {
      setError('Failed to fetch project data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    try {
      const response = await taskAPI.createTask({
        ...newTask,
        assignedTo: newTask.assignedTo || undefined,
        dueDate: newTask.dueDate || undefined,
        projectId,
      });
      setTasks([...tasks, response.data.task]);
      setNewTask({ title: '', description: '', dueDate: '', priority: 'medium', assignedTo: '' });
      setShowAddTask(false);
      setError('');
      await fetchProjectData();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await taskAPI.deleteTask(taskId);
      setTasks(tasks.filter((t) => t.id !== taskId));
      await fetchProjectData();
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  const handleDragEnd = async (result) => {
    const { destination, draggableId } = result;
    if (!destination) return;

    const newStatus = destination.droppableId;
    const task = tasks.find((t) => t.id === draggableId);

    if (task.status === newStatus) return;

    try {
      await taskAPI.updateTask(draggableId, { status: newStatus });
      setTasks(
        tasks.map((t) => (t.id === draggableId ? { ...t, status: newStatus } : t))
      );
      await fetchProjectData();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update task');
    }
  };

  const handleTaskFieldUpdate = async (taskId, updates) => {
    try {
      const response = await taskAPI.updateTask(taskId, updates);
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === taskId ? response.data.task : task))
      );
      await fetchProjectData();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update task');
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      const response = await projectAPI.addMember(projectId, {
        email: newMemberEmail,
        role: memberRole,
      });
      setMemberMessage(response.data.message || 'Member action completed.');
      setError('');
      setNewMemberEmail('');
      setMemberRole('member');
      await fetchProjectData();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add member');
      setMemberMessage('');
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm('Remove this member from the project?')) return;
    try {
      await projectAPI.removeMember(projectId, memberId);
      await fetchProjectData();
    } catch (err) {
      setError('Failed to remove member');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <Loader size={40} className="animate-spin text-emerald-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Project not found</p>
          <button
            onClick={() => navigate('/projects')}
            className="text-emerald-700 hover:text-emerald-800 font-semibold"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  const tasksByStatus = {
    todo: tasks.filter((t) => t.status === 'todo'),
    in_progress: tasks.filter((t) => t.status === 'in_progress'),
    done: tasks.filter((t) => t.status === 'done'),
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="w-full px-6 py-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/projects')}
                className="text-gray-600 hover:text-gray-900 transition"
              >
                <ArrowLeft size={24} />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
                <p className="text-gray-600 text-sm">{project.members.length} members • {tasks.length} tasks</p>
              </div>
            </div>
            <button
              onClick={() => setShowMembers(true)}
              className="bg-white border border-gray-300 text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-50 transition flex items-center gap-2 font-medium"
            >
              <Users size={18} />
              Members
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="w-full px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-8">
              {error}
            </div>
          )}

          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition">
                <p className="text-gray-600 text-sm font-medium mb-2">Total Tasks</p>
              <p className="text-3xl font-bold text-emerald-700">{stats.totalTasks}</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition">
                <p className="text-gray-600 text-sm font-medium mb-2">Completed</p>
                <p className="text-3xl font-bold text-neutral-900">{stats.completedTasks}</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition">
                <p className="text-gray-600 text-sm font-medium mb-2">In Progress</p>
                <p className="text-3xl font-bold text-emerald-600">{stats.inProgressTasks}</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition">
                <p className="text-gray-600 text-sm font-medium mb-2">Overdue</p>
                <p className="text-3xl font-bold text-neutral-900">{stats.overdueTasks}</p>
              </div>
            </div>
          )}

          {/* Members Modal */}
          {showMembers && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 max-h-96 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Project Members</h2>
                  <button
                    onClick={() => setShowMembers(false)}
                    className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition"
                    title="Close members modal"
                    aria-label="Close members modal"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold mb-3 text-sm text-gray-600">TEAM ({project.members.length})</h3>
                  <div className="space-y-2">
                    {project.members.map((member) => (
                      <div key={member.id} className="flex justify-between items-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                        <div>
                          <p className="font-medium text-gray-900">{member.user.name}</p>
                          <p className="text-xs text-gray-600">{member.user.email}</p>
                          <span className={`text-xs font-semibold px-2 py-1 rounded inline-block mt-2 ${
                            member.role === 'admin' ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-800'
                          }`}>
                            {member.role === 'admin' ? 'Admin' : 'Member'}
                          </span>
                        </div>
                        {isAdmin && member.user.id !== user.id && (
                          <button
                            onClick={() => handleRemoveMember(member.user.id)}
                            className="text-red-600 hover:bg-red-50 p-2 rounded transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {isAdmin && Array.isArray(project.invites) && project.invites.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold mb-3 text-sm text-gray-600">
                      PENDING INVITES ({project.invites.length})
                    </h3>
                    <div className="space-y-2">
                      {project.invites.map((invite) => (
                        <div
                          key={invite.id}
                          className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg"
                        >
                          <p className="font-medium text-gray-900">{invite.email}</p>
                          <p className="text-xs text-gray-600 mt-1">
                            Role: {invite.role === 'admin' ? 'Admin' : 'Member'}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Invited on{' '}
                            {new Date(invite.createdAt).toLocaleString(undefined, {
                              dateStyle: 'medium',
                              timeStyle: 'short',
                            })}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {isAdmin && (
                  <>
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="font-semibold mb-3 text-sm text-gray-600">ADD MEMBER</h3>
                      <p className="text-xs text-gray-500 mb-3">
                        Enter any email. If account exists, member is added now; otherwise an invite is saved
                        and user is auto-added after signup with same email.
                      </p>
                      {memberMessage && (
                        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-2 rounded-lg text-xs animate-fade-up">
                          {memberMessage}
                        </div>
                      )}
                      <form onSubmit={handleAddMember} className="space-y-3">
                        <div className="relative">
                          <input
                            type="text"
                            value={newMemberEmail}
                            onChange={(e) => {
                              setNewMemberEmail(e.target.value);
                              setShowSuggestions(true);
                            }}
                            onFocus={() => setShowSuggestions(true)}
                            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                            placeholder="Type a name or email"
                            autoComplete="off"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                          />
                          {showSuggestions && (
                            <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-md max-h-60 overflow-y-auto">
                              {loadingSuggestions && (
                                <div className="px-3 py-2 text-xs text-gray-500">Searching...</div>
                              )}
                              {!loadingSuggestions && memberSuggestions.length === 0 && (
                                <div className="px-3 py-2 text-xs text-gray-500">
                                  No matching users. Press Add Member to send invite.
                                </div>
                              )}
                              {!loadingSuggestions &&
                                memberSuggestions.map((suggestion) => (
                                  <button
                                    key={suggestion.id}
                                    type="button"
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={() => {
                                      setNewMemberEmail(suggestion.email);
                                      setShowSuggestions(false);
                                    }}
                                    className="w-full text-left px-3 py-2 hover:bg-emerald-50 transition"
                                  >
                                    <p className="text-sm font-medium text-gray-900">
                                      {suggestion.name}
                                    </p>
                                    <p className="text-xs text-gray-500">{suggestion.email}</p>
                                  </button>
                                ))}
                            </div>
                          )}
                        </div>
                        <select
                          value={memberRole}
                          onChange={(e) => setMemberRole(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                        >
                          <option value="member">Member</option>
                          <option value="admin">Admin</option>
                        </select>
                        <button
                          type="submit"
                          className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 active:scale-[0.98] transition-all font-medium text-sm shadow-sm"
                        >
                          Add Member
                        </button>
                      </form>
                    </div>
                  </>
                )}

                <button
                  onClick={() => setShowMembers(false)}
                  className="w-full mt-6 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {/* Add Task Form */}
          {isAdmin && !showAddTask && (
            <div className="mb-8">
              <button
                onClick={() => setShowAddTask(true)}
                className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 active:scale-[0.98] shadow-sm hover:shadow-md transition-all flex items-center gap-2 font-medium"
              >
                <Plus size={20} />
                Add Task
              </button>
            </div>
          )}

          {showAddTask && isAdmin && (
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
              <h3 className="font-bold text-lg mb-4 text-gray-900">Create New Task</h3>
              <form onSubmit={handleAddTask} className="space-y-4">
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="Task title"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  placeholder="Task description"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                  rows={3}
                />
                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  min={MIN_DUE_DATE}
                  max={MAX_DUE_DATE}
                  title="Task due date (allowed year range: 2000 to 2100)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
                <select
                  value={newTask.assignedTo}
                  onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="">Unassigned</option>
                  {project.members.map((member) => (
                    <option key={member.user.id} value={member.user.id}>
                      {member.user.name} ({member.role})
                    </option>
                  ))}
                </select>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 active:scale-[0.98] transition-all font-medium shadow-sm"
                  >
                    Create Task
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddTask(false)}
                    className="flex-1 border border-gray-300 text-gray-900 py-3 rounded-lg hover:bg-gray-50 transition font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Kanban Board */}
          <DragDropContext onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {statuses.map((status) => (
                <Droppable key={status} droppableId={status}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`bg-white rounded-lg border-2 ${
                        snapshot.isDraggingOver ? 'border-emerald-400 bg-emerald-50' : 'border-neutral-200'
                      } p-6 min-h-96 transition`}
                    >
                      <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center justify-between">
                        {statusLabels[status]}
                        <span className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium">
                          {tasksByStatus[status].length}
                        </span>
                      </h2>
                      <div className="space-y-3">
                        {tasksByStatus[status].map((task, index) => (
                          <Draggable key={task.id} draggableId={task.id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition ${
                                  snapshot.isDragging ? 'shadow-lg' : ''
                                }`}
                              >
                                <div className="flex justify-between items-start gap-2">
                                  <div className="flex-1">
                                    <h3 className="font-medium text-gray-900 text-sm">{task.title}</h3>
                                    {task.description && (
                                      <p className="text-xs text-gray-600 mt-2 line-clamp-2">{task.description}</p>
                                    )}
                                    <div className="flex gap-2 mt-3 flex-wrap">
                                      <span
                                        className={`text-xs px-2 py-1 rounded font-semibold ${
                                          priorityColors[task.priority] || priorityColors.medium
                                        }`}
                                      >
                                        {task.priority}
                                      </span>
                                      {task.dueDate && (
                                        <span
                                          className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
                                          title={`Due on ${new Date(task.dueDate).toLocaleString(undefined, {
                                            dateStyle: 'full',
                                          })}`}
                                        >
                                          {new Date(task.dueDate).toLocaleDateString()}
                                        </span>
                                      )}
                                      {task.assignedUser && (
                                        <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                                          {task.assignedUser.name}
                                        </span>
                                      )}
                                    </div>
                                    {(isAdmin || task.assignedTo === user?.id) && (
                                      <div className="mt-3 grid grid-cols-2 gap-2">
                                        <select
                                          value={task.status}
                                          onChange={(e) =>
                                            handleTaskFieldUpdate(task.id, { status: e.target.value })
                                          }
                                          className="text-xs px-2 py-1 border border-gray-300 rounded-md bg-white"
                                        >
                                          <option value="todo">To Do</option>
                                          <option value="in_progress">In Progress</option>
                                          <option value="done">Done</option>
                                        </select>
                                        {isAdmin && (
                                          <select
                                            value={task.assignedTo || ''}
                                            onChange={(e) =>
                                              handleTaskFieldUpdate(task.id, {
                                                assignedTo: e.target.value || null,
                                              })
                                            }
                                            className="text-xs px-2 py-1 border border-gray-300 rounded-md bg-white"
                                          >
                                            <option value="">Unassigned</option>
                                            {project.members.map((member) => (
                                              <option key={member.user.id} value={member.user.id}>
                                                {member.user.name}
                                              </option>
                                            ))}
                                          </select>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                  {isAdmin && (
                                    <button
                                      onClick={() => handleDeleteTask(task.id)}
                                      className="text-gray-400 hover:text-red-600 transition p-1"
                                    >
                                      <Trash2 size={16} />
                                    </button>
                                  )}
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    </div>
                  )}
                </Droppable>
              ))}
            </div>
          </DragDropContext>
        </div>
      </div>
    </div>
  );
}
