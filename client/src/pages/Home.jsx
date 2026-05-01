import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Users, Zap, ArrowRight, Layers } from 'lucide-react';
import { useAuthStore } from '../store';

export default function Home() {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Full Width */}
      <div className="w-full bg-gradient-to-b from-gray-50 via-white to-white border-b border-gray-200">
        <div className="w-full px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  Manage Projects with Ease
                </h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Tazkly helps your team collaborate better. Create projects, assign tasks, track progress, and stay organized with role-based access control.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  {user ? (
                    <Link
                      to="/projects"
                      className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 active:scale-[0.98] shadow-sm hover:shadow-md transition-all"
                    >
                      Go to Projects
                      <ArrowRight size={18} />
                    </Link>
                  ) : (
                    <>
                      <Link
                        to="/signup"
                        className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 active:scale-[0.98] shadow-sm hover:shadow-md transition-all"
                      >
                        Get Started
                        <ArrowRight size={18} />
                      </Link>
                      <Link
                        to="/login"
                        className="inline-flex items-center justify-center gap-2 border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition"
                      >
                        Sign In
                      </Link>
                    </>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-emerald-100 to-emerald-50 p-8 rounded-lg border border-emerald-200 card-hover">
                  <Layers className="text-emerald-700 mb-4" size={32} />
                  <p className="font-semibold text-neutral-900">5+ Projects</p>
                  <p className="text-sm text-neutral-600">Per user minimum</p>
                </div>
                <div className="bg-gradient-to-br from-neutral-100 to-white p-8 rounded-lg border border-neutral-200 mt-8 card-hover">
                  <CheckCircle className="text-neutral-900 mb-4" size={32} />
                  <p className="font-semibold text-neutral-900">100+ Tasks</p>
                  <p className="text-sm text-neutral-600">Full lifecycle</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section - Full Width */}
      <div className="w-full px-6 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-neutral-200 rounded-xl p-8 hover:border-emerald-300 card-hover bg-white">
              <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mb-4 ring-1 ring-emerald-100">
                <CheckCircle className="text-emerald-700" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-3">Smart task management</h3>
              <p className="text-neutral-600 leading-relaxed">
                Create, assign, and track tasks with priorities, due dates, and live status updates. Drag and drop between columns.
              </p>
            </div>

            <div className="border border-neutral-200 rounded-xl p-8 hover:border-emerald-300 card-hover bg-white">
              <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mb-4 ring-1 ring-emerald-100">
                <Users className="text-emerald-700" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-3">Team collaboration</h3>
              <p className="text-neutral-600 leading-relaxed">
                Invite by email. Roles are per-project. Admins manage, members focus on what they own.
              </p>
            </div>

            <div className="border border-neutral-200 rounded-xl p-8 hover:border-emerald-300 card-hover bg-white">
              <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mb-4 ring-1 ring-emerald-100">
                <Zap className="text-emerald-700" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-3">Quick dashboard</h3>
              <p className="text-neutral-600 leading-relaxed">
                Status splits, overdue counts, tasks per teammate. A small dashboard, not a 12-tab analytics suite.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works - Full Width */}
      <div className="w-full px-6 py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Create Account', desc: 'Sign up in seconds with your email' },
              { num: '02', title: 'Build Projects', desc: 'Create your first project easily' },
              { num: '03', title: 'Add Members', desc: 'Invite your team with roles' },
              { num: '04', title: 'Manage Tasks', desc: 'Organize and track progress' },
            ].map((step, i) => (
              <div key={i} className="group">
                <div className="text-4xl font-bold text-emerald-600 mb-4 group-hover:translate-x-0.5 transition">{step.num}</div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{step.title}</h3>
                <p className="text-neutral-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section - Full Width */}
      <div className="w-full px-6 py-16 bg-gradient-to-r from-emerald-600 to-emerald-700">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-emerald-100 mb-8 text-lg">Set up your first project in under a minute.</p>
          {!user && (
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-3 rounded-lg font-semibold hover:bg-neutral-100 active:scale-[0.98] shadow-sm transition-all"
            >
              Start free
              <ArrowRight size={18} />
            </Link>
          )}
        </div>
      </div>

      {/* Footer - Full Width */}
      <footer className="w-full px-6 py-12 bg-gray-900 text-gray-400 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-emerald-600 rounded">
                  <span className="text-white text-xs font-bold flex items-center justify-center h-full">T</span>
                </div>
                <span className="text-white font-semibold">Tazkly</span>
              </div>
              <p className="text-sm">Project management made simple.</p>
            </div>
            <div>
              <p className="text-white font-semibold mb-4 text-sm">Product</p>
              <ul className="space-y-2 text-sm">
                <li><Link to="/features" className="hover:text-white transition">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-white transition">Pricing</Link></li>
                <li><Link to="/security" className="hover:text-white transition">Security</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-4 text-sm">Resources</p>
              <ul className="space-y-2 text-sm">
                <li><Link to="/docs" className="hover:text-white transition">Docs</Link></li>
                <li><Link to="/blog" className="hover:text-white transition">Blog</Link></li>
                <li><Link to="/support" className="hover:text-white transition">Support</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-4 text-sm">Legal</p>
              <ul className="space-y-2 text-sm">
                <li><Link to="/privacy" className="hover:text-white transition">Privacy</Link></li>
                <li><Link to="/terms" className="hover:text-white transition">Terms</Link></li>
                <li><Link to="/license" className="hover:text-white transition">License</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-sm text-center">
            <p>&copy; 2026 Tazkly. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
