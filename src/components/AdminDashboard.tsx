import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Filter, Search, BarChart3, TrendingUp, MessageSquare, Phone, Trash2 } from 'lucide-react';

interface Lead {
  id: string;
  name?: string;
  phone?: string;
  email?: string;
  propertyType?: string;
  purpose?: string;
  location?: string;
  budget?: string;
  propertySize?: string;
  requirements?: string;
  source: string;
  date: string;
  status: string;
}

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(() => {
    fetchLeads();
    fetchAnalytics();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/leads');
      if (res.ok) {
        const data = await res.json();
        setLeads(data.reverse()); // Newest first
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await fetch('/api/analytics');
      if (res.ok) {
        setAnalytics(await res.json());
      }
    } catch (e) {
      console.error(e);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        fetchLeads();
      }
    } catch (e) {
      console.error(e);
    }
  };
  
  const deleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;
    try {
      const res = await fetch(`/api/leads/${id}`, { method: 'DELETE' });
      if (res.ok) fetchLeads();
    } catch (e) {
      console.error(e);
    }
  };

  const filteredLeads = leads.filter(l => 
    (l.name?.toLowerCase().includes(searchTerm.toLowerCase()) || '') ||
    (l.phone?.includes(searchTerm) || '') ||
    (l.purpose?.toLowerCase().includes(searchTerm.toLowerCase()) || '')
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif text-brand-charcoal mb-2">Admin Dashboard</h1>
            <p className="text-brand-charcoal/60 text-sm">Manage leads and view AI performance analytics.</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" className="px-4 py-2 bg-white border border-gray-200 text-sm font-semibold rounded-sm hover:bg-gray-50 transition-colors">
              View Website
            </a>
          </div>
        </header>

        {/* Analytics Summary */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <div className="bg-white p-6 rounded-sm border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2 text-brand-charcoal/60">
                <Users className="w-5 h-5" /> <span className="text-sm font-medium">Total Leads</span>
              </div>
              <div className="text-3xl font-serif text-brand-charcoal">{analytics.totalLeads}</div>
            </div>
            <div className="bg-white p-6 rounded-sm border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2 text-brand-charcoal/60">
                <TrendingUp className="w-5 h-5" /> <span className="text-sm font-medium">Buyer Inquiries</span>
              </div>
              <div className="text-3xl font-serif text-brand-charcoal">{analytics.buyerInquiries}</div>
            </div>
            <div className="bg-white p-6 rounded-sm border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2 text-brand-charcoal/60">
                <MessageSquare className="w-5 h-5" /> <span className="text-sm font-medium">Chatbot Leads</span>
              </div>
              <div className="text-3xl font-serif text-brand-charcoal">{analytics.chatbotLeads}</div>
            </div>
            <div className="bg-white p-6 rounded-sm border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-2 text-brand-charcoal/60">
                <Phone className="w-5 h-5" /> <span className="text-sm font-medium">Voice Leads</span>
              </div>
              <div className="text-3xl font-serif text-brand-charcoal">{analytics.voiceLeads}</div>
            </div>
          </div>
        )}

        {/* Leads Table */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-xl font-serif text-brand-charcoal">Recent Leads</h2>
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, phone, purpose..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-sm focus:outline-none focus:border-brand-gold bg-gray-50"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 font-medium">
                <tr>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Name & Contact</th>
                  <th className="px-6 py-4">Purpose</th>
                  <th className="px-6 py-4">Location & Budget</th>
                  <th className="px-6 py-4">Source</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(lead.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-brand-charcoal">{lead.name || 'Unknown'}</div>
                      <div className="text-gray-500">{lead.phone}</div>
                      <div className="text-gray-500">{lead.email}</div>
                    </td>
                    <td className="px-6 py-4 text-brand-charcoal">
                      <span className="inline-flex px-2 py-1 bg-gray-100 text-xs font-medium rounded-sm">
                        {lead.purpose}
                      </span>
                      {lead.propertyType && <div className="mt-1 text-xs text-gray-500">{lead.propertyType}</div>}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <div>{lead.location || 'N/A'}</div>
                      <div className="font-medium text-brand-gold">{lead.budget || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      <span className="flex items-center gap-1.5 text-xs">
                        {lead.source === 'Voice Agent' ? <Phone className="w-3 h-3"/> : <MessageSquare className="w-3 h-3"/>}
                        {lead.source}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                        className={`text-xs font-semibold py-1.5 px-2 rounded-sm border ${
                          lead.status === 'New' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          lead.status === 'Qualified' ? 'bg-green-50 text-green-700 border-green-200' :
                          lead.status === 'Closed' ? 'bg-gray-100 text-gray-700 border-gray-200' :
                          'bg-yellow-50 text-yellow-700 border-yellow-200'
                        } focus:outline-none`}
                      >
                        <option>New</option>
                        <option>Contacted</option>
                        <option>Qualified</option>
                        <option>Follow-up</option>
                        <option>Converted</option>
                        <option>Closed</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => deleteLead(lead.id)} className="text-red-500 hover:text-red-700 p-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                      No leads found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
