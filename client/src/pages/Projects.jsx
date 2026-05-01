import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Loader, FolderOpen, Users, CheckSquare } from 'lucide-react';
import { projectAPI } from '../services/api';
import { useProjectStore } from '../store';

export default function Projects() {
  const navigate = useNavigate();
  const { projects, setProjects, isLoading, setLoading } = useProjectStore();
  const [projectName, setProjectName] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await projectAPI.getProjects();
      setProjects(response.data.projects);
    } catch (err) {
      setError('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!projectName.trim()) return;

    setLoading(true);
    try {
      await projectAPI.createProject({ name: projectName });
      await fetchProjects();
      setProjectName('');
      setShowCreateForm(false);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="bg-white border-b border-neutral-200 sticky top-16 z-30">
        <div className="w-full px-6 py-8">
          <div className="max-w-6xl mx-auto flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-neutral-900 mb-2 tracking-tight">Projects</h1>
              <p className="text-neutral-600">
                {projects.length} {projects.length === 1 ? 'project' : 'projects'}
              </p>
            </div>
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 active:scale-[0.98] shadow-sm hover:shadow-md transition-all flex items-center gap-2 font-medium"
            >
              <Plus size={20} />
              New Project
            </button>
          </div>
        </div>
      </div>

      <div className="w-full px-6 py-8">
        <div className="max-w-6xl mx-auto">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-8 animate-fade-up">
              {error}
            </div>
          )}

          {showCreateForm && (
            <div className="bg-white rounded-xl border border-neutral-200 p-6 mb-8 animate-fade-up shadow-sm">
              <h2 className="text-xl font-bold text-neutral-900 mb-4">Create new project</h2>
              <form onSubmit={handleCreateProject} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Project name"
                  autoFocus
                  className="flex-1 px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                />
                <button
                  type="submit"
                  disabled={isLoading || !projectName.trim()}
                  className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium flex items-center gap-2 justify-center shadow-sm"
                >
                  {isLoading && <Loader size={16} className="animate-spin" />}
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-6 py-3 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition font-medium"
                >
                  Cancel
                </button>
              </form>
            </div>
          )}

          {isLoading && projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader size={40} className="animate-spin text-emerald-600 mb-4" />
              <p className="text-neutral-600">Loading projects...</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="bg-white rounded-xl border border-neutral-200 border-dashed p-12 text-center">
              <FolderOpen size={48} className="text-neutral-300 mx-auto mb-4" />
              <p className="text-neutral-600 text-lg mb-6">No projects yet</p>
              <button
                onClick={() => setShowCreateForm(true)}
                className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 active:scale-[0.98] transition-all font-medium shadow-sm"
              >
                <Plus size={20} />
                Create your first project
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => navigate(`/projects/${project.id}`)}
                  className="bg-white rounded-xl border border-neutral-200 hover:border-emerald-300 card-hover cursor-pointer p-6 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-emerald-50 ring-1 ring-emerald-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-100 transition">
                      <FolderOpen size={24} className="text-emerald-700" />
                    </div>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full ring-1 ring-emerald-100">
                      Active
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-neutral-900 mb-4 group-hover:text-emerald-700 transition line-clamp-2">
                    {project.name}
                  </h3>

                  <div className="flex flex-col gap-3 pt-4 border-t border-neutral-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-neutral-600">
                        <Users size={16} />
                        <span className="text-sm font-medium">
                          {project.members.length}{' '}
                          {project.members.length === 1 ? 'member' : 'members'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-neutral-600">
                        <CheckSquare size={16} />
                        <span className="text-sm font-medium">
                          {project._count.tasks}{' '}
                          {project._count.tasks === 1 ? 'task' : 'tasks'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
