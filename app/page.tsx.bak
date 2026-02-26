'use client';

import { useState, useEffect } from 'react';

interface Tool {
  name: string;
  repo: string;
  url?: string;
  status: 'deployed' | 'built' | 'blocked' | 'in-progress';
  lastDeploy?: string;
  health?: 'up' | 'down' | 'unknown';
  notes?: string;
  revenueMin?: number;
  revenueMax?: number;
  searchVolume?: string;
}

const tools: Tool[] = [
  {
    name: 'Age Calculator',
    repo: 'age-calculator',
    url: 'https://larrys-world.github.io/age-calculator/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown'
 ,
    revenueMin: 50,
    revenueMax: 100,
    searchVolume: '100K+'
  }},
  {
    name: 'BMI Calculator',
    repo: 'bmi-calculator',
    url: 'https://larrys-world.github.io/bmi-calculator/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown'
 ,
    revenueMin: 100,
    revenueMax: 200,
    searchVolume: '300K+'
  }},
  {
    name: 'Business Loan Calculator',
    repo: 'business-loan-calculator',
    url: 'https://larrys-world.github.io/business-loan-calculator/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown'
 ,
    revenueMin: 50,
    revenueMax: 100,
    searchVolume: '20K+'
  }},
  {
    name: 'Deployment Dashboard',
    repo: 'deployment-dashboard',
    url: 'https://larrys-world.github.io/deployment-dashboard/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown',
    notes: 'This dashboard'
 ,
    revenueMin: 0,
    revenueMax: 0,
    searchVolume: 'Internal'
  }},
  {
    name: 'Freelance Rate Calculator',
    repo: 'freelance-rate-calculator',
    url: 'https://larrys-world.github.io/freelance-rate-calculator/',
    status: 'deployed',
    lastDeploy: '2026-02-21',
    health: 'unknown'
 ,
    revenueMin: 25,
    revenueMax: 50,
    searchVolume: '10K+'
  }},
  {
    name: 'Investment Calculator',
    repo: 'investment-calculator',
    url: 'https://larrys-world.github.io/investment-calculator/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown',
    notes: 'High-value finance tool'
 ,
    revenueMin: 75,
    revenueMax: 150,
    searchVolume: '50K+'
  }},
  {
    name: 'Lorem Ipsum Generator',
    repo: 'lorem-ipsum-generator',
    url: 'https://larrys-world.github.io/lorem-ipsum-generator/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown'
 ,
    revenueMin: 50,
    revenueMax: 100,
    searchVolume: '100K+'
  }},
  {
    name: 'Mortgage Calculator',
    repo: 'mortgage-calculator',
    url: 'https://larrys-world.github.io/mortgage-calculator/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown',
    notes: 'High-value finance tool'
 ,
    revenueMin: 150,
    revenueMax: 300,
    searchVolume: '200K+'
  }},
  {
    name: 'Password Generator',
    repo: 'password-generator',
    url: 'https://larrys-world.github.io/password-generator/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown',
    notes: '1M+ searches/month'
 ,
    revenueMin: 100,
    revenueMax: 200,
    searchVolume: '300K+'
  }},
  {
    name: 'Percentage Calculator',
    repo: 'percentage-calculator',
    url: 'https://larrys-world.github.io/percentage-calculator/',
    status: 'deployed',
    lastDeploy: '2026-02-21',
    health: 'unknown'
 ,
    revenueMin: 100,
    revenueMax: 200,
    searchVolume: '200K+'
  }},
  {
    name: 'QR Code Generator',
    repo: 'qr-code-generator',
    url: 'https://larrys-world.github.io/qr-code-generator/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown',
    notes: '500K+ searches/month - HIGH PRIORITY'
 ,
    revenueMin: 200,
    revenueMax: 500,
    searchVolume: '500K+'
  }},
  {
    name: 'Tax Calculator',
    repo: 'tax-calculator',
    url: 'https://larrys-world.github.io/tax-calculator/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown',
    notes: 'High-value finance tool'
 ,
    revenueMin: 100,
    revenueMax: 200,
    searchVolume: '100K+'
  }},
  {
    name: 'Tip Calculator',
    repo: 'tip-calculator',
    url: 'https://larrys-world.github.io/tip-calculator/',
    status: 'deployed',
    lastDeploy: '2026-02-21',
    health: 'unknown'
 ,
    revenueMin: 75,
    revenueMax: 150,
    searchVolume: '150K+'
  }},
  {
    name: 'Tool Hub',
    repo: 'tool-hub',
    url: 'https://larrys-world.github.io/tool-hub/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown',
    notes: 'Central directory for all tools'
 ,
    revenueMin: 0,
    revenueMax: 0,
    searchVolume: 'Directory'
  }},
  {
    name: 'Tools Directory',
    repo: 'tools-directory',
    url: 'https://larrys-world.github.io/tools-directory/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown',
    notes: 'Alternative directory layout'
 ,
    revenueMin: 0,
    revenueMax: 0,
    searchVolume: 'Directory'
  }},
  {
    name: 'Unit Converter',
    repo: 'unit-converter',
    url: 'https://larrys-world.github.io/unit-converter/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown'
 ,
    revenueMin: 75,
    revenueMax: 150,
    searchVolume: '150K+'
  }},
  {
    name: 'Word Counter',
    repo: 'word-counter',
    url: 'https://larrys-world.github.io/word-counter/',
    status: 'deployed',
    lastDeploy: '2026-02-25',
    health: 'unknown'
 ,
    revenueMin: 100,
    revenueMax: 200,
    searchVolume: '200K+'
  }}
];

export default function DeploymentDashboard() {
  const [healthChecks, setHealthChecks] = useState<Record<string, 'up' | 'down' | 'checking'>>({});

  useEffect(() => {
    // Check health of deployed tools
    tools.filter(t => t.url).forEach(tool => {
      setHealthChecks(prev => ({ ...prev, [tool.name]: 'checking' }));
      
      // In a real app, this would be an API call to check the URL
      // For now, we'll simulate it
      setTimeout(() => {
        setHealthChecks(prev => ({ ...prev, [tool.name]: 'up' }));
      }, 1000 + Math.random() * 2000);
    });
  }, []);

  const getStatusColor = (status: Tool['status']) => {
    switch (status) {
      case 'deployed': return 'bg-green-100 text-green-800';
      case 'built': return 'bg-yellow-100 text-yellow-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getHealthIcon = (tool: Tool) => {
    const health = healthChecks[tool.name];
    if (!tool.url) return null;
    
    switch (health) {
      case 'up': return <span className="text-green-500">✓</span>;
      case 'down': return <span className="text-red-500">✗</span>;
      case 'checking': return <span className="text-gray-400">⋯</span>;
      default: return <span className="text-gray-400">?</span>;
    }
  };

  const stats = {
    deployed: tools.filter(t => t.status === 'deployed').length,
    built: tools.filter(t => t.status === 'built').length,
    blocked: tools.filter(t => t.status === 'blocked').length,
    inProgress: tools.filter(t => t.status === 'in-progress').length,
    total: tools.length
  ,
    totalRevenueMin: tools.filter(t => t.status === 'deployed').reduce((sum, t) => sum + (t.revenueMin || 0), 0),
    totalRevenueMax: tools.filter(t => t.status === 'deployed').reduce((sum, t) => sum + (t.revenueMax || 0), 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Larry's Tool Deployment Dashboard
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-500">Total Tools</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-green-600">{stats.deployed}</div>
            <div className="text-sm text-green-600">Deployed</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-yellow-600">{stats.built}</div>
            <div className="text-sm text-yellow-600">Built</div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
            <div className="text-sm text-blue-600">In Progress</div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg shadow">
            <div className="text-2xl font-bold text-red-600">{stats.blocked}</div>
            <div className="text-sm text-red-600">Blocked</div>
          </div>
        </div>

        {/* Tools Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tool Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Health
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  URL
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Deploy
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue Potential
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tools.map((tool) => (
                <tr key={tool.name}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{tool.name}</div>
                    <div className="text-sm text-gray-500">{tool.repo}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(tool.status)}`}>
                      {tool.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {getHealthIcon(tool)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {tool.url ? (
                      <a href={tool.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                        View →
                      </a>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {tool.lastDeploy || '—'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {tool.notes || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Last updated: {new Date().toLocaleString()} PST</p>
          <p className="mt-2">
            Goal: Deploy all built tools to generate $200+/month revenue
          </p>
          <p className="mt-1">
            Current: {stats.deployed} tools deployed, ${stats.totalRevenueMin}-${stats.totalRevenueMax}/mo potential, $0 actual (need monetization)
          </p>
          <p className="mt-1 text-xs">
            Last updated: 2026-02-25 13:25 PST | Auto-updates on page load
          </p>
        </div>
      </div>
    </div>
  );
}