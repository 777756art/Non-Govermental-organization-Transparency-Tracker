import React, { useState } from 'react';
import { MapPin, Users, Clock, CheckCircle, AlertCircle, Share2 } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  goal: number;
  raised: number;
  location: string;
  beneficiaries: number;
  daysLeft: number;
  status: 'active' | 'completed' | 'at-risk';
  impact: string;
  image: string;
}

const ProjectTracker: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: '1',
      name: 'Rural Education Initiative',
      description: 'Building schools and providing education to underprivileged children in rural areas',
      goal: 500000,
      raised: 385000,
      location: 'Madhya Pradesh',
      beneficiaries: 2500,
      daysLeft: 45,
      status: 'active',
      impact: '1 child educated for ₹200',
      image: '🎓'
    },
    {
      id: '2',
      name: 'Healthcare & Wellness Program',
      description: 'Mobile health camps and medical assistance in underserved regions',
      goal: 300000,
      raised: 280000,
      location: 'Bihar',
      beneficiaries: 5000,
      daysLeft: 15,
      status: 'active',
      impact: '1 patient treated for ₹60',
      image: '🏥'
    },
    {
      id: '3',
      name: 'Water & Sanitation Project',
      description: 'Installing clean water systems and sanitation facilities',
      goal: 750000,
      raised: 750000,
      location: 'Gujarat',
      beneficiaries: 8000,
      daysLeft: 0,
      status: 'completed',
      impact: '1 family provided clean water',
      image: '💧'
    },
    {
      id: '4',
      name: 'Women Empowerment & Skill Training',
      description: 'Vocational training for women in textile and handicrafts',
      goal: 200000,
      raised: 85000,
      location: 'Rajasthan',
      beneficiaries: 500,
      daysLeft: 90,
      status: 'at-risk',
      impact: '1 woman trained for ₹400',
      image: '👩'
    }
  ];

  const getStatusColor = (status: string) => {
    if (status === 'completed') return 'text-emerald-400 bg-emerald-900/20';
    if (status === 'at-risk') return 'text-red-400 bg-red-900/20';
    return 'text-blue-400 bg-blue-900/20';
  };

  const getProgressPercentage = (raised: number, goal: number) => {
    return Math.round((raised / goal) * 100);
  };

  if (selectedProject) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedProject(null)}
          className="text-slate-400 hover:text-white transition flex items-center gap-2"
        >
          ← Back to Projects
        </button>

        <div className="bg-slate-800 rounded-lg p-8 border border-slate-700">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Project Image & Details */}
            <div className="lg:col-span-1">
              <div className="text-6xl mb-4">{selectedProject.image}</div>
              <h2 className="text-3xl font-bold mb-2">{selectedProject.name}</h2>
              <p className="text-slate-400 mb-6">{selectedProject.description}</p>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <span>{selectedProject.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-blue-400" />
                  <span>{selectedProject.beneficiaries.toLocaleString()} beneficiaries</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-orange-400" />
                  <span>{selectedProject.daysLeft} days left</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 py-2 rounded-lg font-medium transition">
                  💚 Donate
                </button>
                <button className="flex-1 bg-slate-700 hover:bg-slate-600 py-2 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>

            {/* Funding Progress */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-4">Funding Progress</h3>
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span>₹{selectedProject.raised.toLocaleString()} raised</span>
                    <span className="text-slate-400">of ₹{selectedProject.goal.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full transition-all"
                      style={{ width: `${getProgressPercentage(selectedProject.raised, selectedProject.goal)}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-emerald-400 mt-2">{getProgressPercentage(selectedProject.raised, selectedProject.goal)}% funded</p>
                </div>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-6">
                <h4 className="font-bold mb-4">Impact Metrics</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Impact per rupee</p>
                    <p className="text-2xl font-bold">{selectedProject.impact}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Status</p>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedProject.status)}`}>
                      {selectedProject.status === 'completed' && <CheckCircle className="w-4 h-4" />}
                      {selectedProject.status === 'at-risk' && <AlertCircle className="w-4 h-4" />}
                      {selectedProject.status.charAt(0).toUpperCase() + selectedProject.status.slice(1)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-6">
                <h4 className="font-bold mb-4">📊 Detailed Breakdown</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-slate-400 mb-1">Budget Allocation</p>
                    <div className="flex gap-2">
                      <div className="flex-1 h-2 bg-blue-500 rounded"></div>
                      <span className="text-sm">40% Operations</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex gap-2">
                      <div className="flex-1 h-2 bg-green-500 rounded"></div>
                      <span className="text-sm">35% Direct Impact</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex gap-2">
                      <div className="flex-1 h-2 bg-purple-500 rounded"></div>
                      <span className="text-sm">15% Administration</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex gap-2">
                      <div className="flex-1 h-2 bg-orange-500 rounded"></div>
                      <span className="text-sm">10% Future Reserve</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {projects.map(project => {
          const progress = getProgressPercentage(project.raised, project.goal);
          return (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 hover:border-slate-600 cursor-pointer transition hover:shadow-lg hover:shadow-slate-800"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="text-4xl">{project.image}</div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status === 'completed' && '✓ Completed'}
                    {project.status === 'active' && '🔴 Active'}
                    {project.status === 'at-risk' && '⚠️ At Risk'}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-1">{project.name}</h3>
                  <p className="text-sm text-slate-400 line-clamp-2">{project.description}</p>
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {project.beneficiaries}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">₹{project.raised.toLocaleString()}</span>
                    <span className="text-sm text-slate-400">of ₹{project.goal.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full transition-all"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-emerald-400 mt-1">{progress}% funded</p>
                </div>

                <button className="w-full bg-emerald-600 hover:bg-emerald-700 py-2 rounded-lg font-medium transition text-sm">
                  View Details & Donate
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectTracker;
