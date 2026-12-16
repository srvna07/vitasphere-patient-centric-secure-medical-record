import React, { useState } from 'react';
import { 
  Shield, 
  Lock, 
  KeyRound, 
  Activity, 
  Upload, 
  Clock, 
  CreditCard, 
  BarChart3, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Share2, 
  Sparkles, 
  Database, 
  UserCheck, 
  Zap,
  Terminal,
  ExternalLink,
  Github,
  Award
} from 'lucide-react';

interface MedicalRecord {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
  zkProofStatus: 'Verified' | 'Generating' | 'Pending';
  hash: string;
}

interface EphemeralSession {
  doctorId: string;
  doctorName: string;
  specialty: string;
  expiresAt: Date;
  token: string;
  accessCount: number;
}

export function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'zk-upload' | 'ephemeral' | 'subscription' | 'analytics' | 'architecture'>('overview');
  
  // FR-001 Zero-Knowledge Document Upload State
  const [records, setRecords] = useState<MedicalRecord[]>([
    { id: 'rec-1', name: 'Cardiac_MRI_2026_Q1.dcm', type: 'DICOM Imaging', size: '42.8 MB', uploadedAt: '2026-03-24 14:10', zkProofStatus: 'Verified', hash: '0x8f9c...3b21' },
    { id: 'rec-2', name: 'Comprehensive_Metabolic_Panel.pdf', type: 'Lab Results', size: '2.4 MB', uploadedAt: '2026-03-22 09:15', zkProofStatus: 'Verified', hash: '0x4e2a...7f12' },
  ]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [newFileName, setNewFileName] = useState('');
  const [newFileType, setNewFileType] = useState('Lab Results');

  // FR-002 Ephemeral Doctor Access State
  const [sessions, setSessions] = useState<EphemeralSession[]>([
    { doctorId: 'doc-881', doctorName: 'Dr. Sarah Jenkins, MD', specialty: 'Cardiology', expiresAt: new Date(Date.now() + 1000 * 60 * 45), token: 'ephem_live_99a8b1', accessCount: 3 }
  ]);
  const [targetDoctor, setTargetDoctor] = useState('Dr. Marcus Vance');
  const [targetSpecialty, setTargetSpecialty] = useState('Neurology');
  const [durationMins, setDurationMins] = useState(60);

  // FR-003 Tiered Subscription State
  const [currentTier, setCurrentTier] = useState<'Free' | 'Pro' | 'Enterprise'>('Pro');

  // FR-004 Privacy-Aware Analytics State
  const [differentialPrivacy, setDifferentialPrivacy] = useState(true);
  const [epsilonValue, setEpsilonValue] = useState(0.5);
  const [analyticsQueryCount, setAnalyticsQueryCount] = useState(1420);

  const handleSimulatedUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName) return;
    setIsUploading(true);
    setUploadProgress(10);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setRecords((curr) => [
            {
              id: `rec-${Date.now()}`,
              name: newFileName.endsWith('.pdf') || newFileName.endsWith('.dcm') ? newFileName : `${newFileName}.pdf`,
              type: newFileType,
              size: `${(Math.random() * 15 + 1).toFixed(1)} MB`,
              uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
              zkProofStatus: 'Verified',
              hash: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`
            },
            ...curr
          ]);
          setNewFileName('');
          return 0;
        }
        return prev + 25;
      });
    }, 300);
  };

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    const newSession: EphemeralSession = {
      doctorId: `doc-${Math.floor(Math.random() * 900 + 100)}`,
      doctorName: targetDoctor,
      specialty: targetSpecialty,
      expiresAt: new Date(Date.now() + 1000 * 60 * durationMins),
      token: `ephem_${Math.random().toString(36).substring(2, 10)}`,
      accessCount: 0
    };
    setSessions([newSession, ...sessions]);
    setTargetDoctor('');
  };

  const revokeSession = (token: string) => {
    setSessions(sessions.filter(s => s.token !== token));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Banner / Navbar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
                VitaSphere
              </span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
                BRD-2026-3026
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('zk-upload')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                activeTab === 'zk-upload' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>ZK Upload</span>
            </button>
            <button
              onClick={() => setActiveTab('ephemeral')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                activeTab === 'ephemeral' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <KeyRound className="w-4 h-4" />
              <span>Ephemeral Access</span>
            </button>
            <button
              onClick={() => setActiveTab('subscription')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                activeTab === 'subscription' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Subscription</span>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                activeTab === 'analytics' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                activeTab === 'architecture' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>Architecture</span>
            </button>
          </nav>

          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Encrypted Vault Active
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Nav Sub-Bar */}
      <div className="md:hidden flex overflow-x-auto p-2 bg-slate-900 border-b border-slate-800 space-x-2">
        <button onClick={() => setActiveTab('overview')} className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'text-slate-300'}`}>Overview</button>
        <button onClick={() => setActiveTab('zk-upload')} className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'zk-upload' ? 'bg-indigo-600 text-white' : 'text-slate-300'}`}>ZK Upload</button>
        <button onClick={() => setActiveTab('ephemeral')} className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'ephemeral' ? 'bg-indigo-600 text-white' : 'text-slate-300'}`}>Ephemeral Access</button>
        <button onClick={() => setActiveTab('subscription')} className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'subscription' ? 'bg-indigo-600 text-white' : 'text-slate-300'}`}>Subscription</button>
        <button onClick={() => setActiveTab('analytics')} className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'analytics' ? 'bg-indigo-600 text-white' : 'text-slate-300'}`}>Analytics</button>
        <button onClick={() => setActiveTab('architecture')} className={`px-3 py-1 rounded text-xs whitespace-nowrap ${activeTab === 'architecture' ? 'bg-indigo-600 text-white' : 'text-slate-300'}`}>Architecture</button>
      </div>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border border-indigo-500/20 p-8 sm:p-12">
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/35 text-indigo-300 text-xs font-semibold mb-6">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Patient-Centric Secure Medical Record Exchange</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
                  Complete Data Sovereignty & Zero-Knowledge Health Records
                </h1>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  VitaSphere bridges the gap between patient data ownership and clinical accessibility. Built with zero-knowledge cryptographic proofs, ephemeral doctor access tokens, and privacy-preserving federated analytics.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setActiveTab('zk-upload')}
                    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-lg shadow-indigo-600/30 transition flex items-center space-x-2"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Try ZK Document Upload</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('ephemeral')}
                    className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-medium transition flex items-center space-x-2"
                  >
                    <KeyRound className="w-4 h-4 text-indigo-400" />
                    <span>Manage Doctor Access</span>
                  </button>
                </div>
              </div>
            </div>

            {/* BRD Feature Grid */}
            <div>
              <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <Award className="w-5 h-5 text-indigo-400" />
                <span>BRD-2026-3026 Core Requirements Dashboard</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* FR-001 */}
                <div 
                  onClick={() => setActiveTab('zk-upload')}
                  className="group bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-bl-full group-hover:bg-indigo-600/10 transition"></div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <Lock className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-indigo-400">FR-001</span>
                      <h3 className="text-lg font-semibold text-white">Zero-Knowledge Document Upload</h3>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">
                    Client-side SHA-256 hashing and zero-knowledge proof generation verify document integrity before uploading, ensuring cloud providers never see raw decrypted medical files.
                  </p>
                  <div className="flex items-center text-xs text-indigo-400 font-medium group-hover:translate-x-1 transition">
                    <span>Test ZK Upload Sandbox</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </div>
                </div>

                {/* FR-002 */}
                <div 
                  onClick={() => setActiveTab('ephemeral')}
                  className="group bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-bl-full group-hover:bg-indigo-600/10 transition"></div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <KeyRound className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-indigo-400">FR-002</span>
                      <h3 className="text-lg font-semibold text-white">Ephemeral Doctor Access</h3>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">
                    Grant time-bounded, cryptographically restricted record viewing tokens to physicians. Revoke instantly or let tokens auto-expire post-consultation.
                  </p>
                  <div className="flex items-center text-xs text-indigo-400 font-medium group-hover:translate-x-1 transition">
                    <span>Manage Access Tokens</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </div>
                </div>

                {/* FR-003 */}
                <div 
                  onClick={() => setActiveTab('subscription')}
                  className="group bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-bl-full group-hover:bg-indigo-600/10 transition"></div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <CreditCard className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-indigo-400">FR-003</span>
                      <h3 className="text-lg font-semibold text-white">Tiered Subscription Enforcement</h3>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">
                    Dynamic tier verification enforcing storage limits, ZK audit frequency, and multi-signature family vault privileges across Free, Pro, and Enterprise tiers.
                  </p>
                  <div className="flex items-center text-xs text-indigo-400 font-medium group-hover:translate-x-1 transition">
                    <span>View Subscription Matrix</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </div>
                </div>

                {/* FR-004 */}
                <div 
                  onClick={() => setActiveTab('analytics')}
                  className="group bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-bl-full group-hover:bg-indigo-600/10 transition"></div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <BarChart3 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-indigo-400">FR-004</span>
                      <h3 className="text-lg font-semibold text-white">Privacy-Aware Analytics</h3>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">
                    Contribute anonymized health trend insights to research databases utilizing configurable differential privacy ($\epsilon$-privacy noise injection).
                  </p>
                  <div className="flex items-center text-xs text-indigo-400 font-medium group-hover:translate-x-1 transition">
                    <span>Configure Privacy Engine</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* FR-001 ZK UPLOAD TAB */}
        {activeTab === 'zk-upload' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-mono text-indigo-400">FR-001</span>
                  <h2 className="text-2xl font-bold text-white">Zero-Knowledge Document Upload Sandbox</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Upload medical records with client-side zero-knowledge proof generation and SHA-256 verification.
                  </p>
                </div>
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs">
                  <Shield className="w-4 h-4" />
                  <span>ZK-SNARK Circuit v2.4 Active</span>
                </div>
              </div>

              {/* Upload Form */}
              <form onSubmit={handleSimulatedUpload} className="bg-slate-950 border border-slate-800 rounded-xl p-6 mb-8">
                <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center space-x-2">
                  <Upload className="w-4 h-4 text-indigo-400" />
                  <span>Secure Client-Side Encryption & Proof Pipeline</span>
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-400 mb-1">Document File Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Pathology_Report_Biopsy.pdf"
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Record Category</label>
                    <select 
                      value={newFileType}
                      onChange={(e) => setNewFileType(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Lab Results">Lab Results</option>
                      <option value="DICOM Imaging">DICOM Imaging</option>
                      <option value="Clinical Notes">Clinical Notes</option>
                      <option value="Genomic Profile">Genomic Profile</option>
                    </select>
                  </div>
                </div>

                {isUploading ? (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Generating ZK Proof & encrypting client-side...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-indigo-500 h-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                ) : (
                  <button 
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition shadow-md shadow-indigo-600/20 flex items-center justify-center space-x-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Encrypt & Upload with ZK Proof</span>
                  </button>
                )}
              </form>

              {/* Records Table */}
              <div>
                <h3 className="text-md font-bold text-white mb-4 flex items-center justify-between">
                  <span>Encrypted Patient Vault ({records.length} items)</span>
                  <span className="text-xs text-slate-400 font-normal">All hashes verified on-chain</span>
                </h3>
                <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-xs font-medium text-slate-400 bg-slate-900/50">
                        <th className="p-3.5">Record Name</th>
                        <th className="p-3.5 hidden sm:table-cell">Category</th>
                        <th className="p-3.5 hidden md:table-cell">Size</th>
                        <th className="p-3.5 hidden lg:table-cell">Timestamp</th>
                        <th className="p-3.5">ZK Proof Status</th>
                        <th className="p-3.5">SHA Hash</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-sm">
                      {records.map((r) => (
                        <tr key={r.id} className="hover:bg-slate-900/40 transition">
                          <td className="p-3.5 font-medium text-slate-200 flex items-center space-x-2">
                            <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                            <span className="truncate max-w-[200px] sm:max-w-xs">{r.name}</span>
                          </td>
                          <td className="p-3.5 text-slate-400 hidden sm:table-cell">{r.type}</td>
                          <td className="p-3.5 text-slate-400 hidden md:table-cell">{r.size}</td>
                          <td className="p-3.5 text-slate-400 hidden lg:table-cell text-xs">{r.uploadedAt}</td>
                          <td className="p-3.5">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              {r.zkProofStatus}
                            </span>
                          </td>
                          <td className="p-3.5 font-mono text-xs text-slate-400">{r.hash}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FR-002 EPHEMERAL DOCTOR ACCESS TAB */}
        {activeTab === 'ephemeral' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-mono text-indigo-400">FR-002</span>
                  <h2 className="text-2xl font-bold text-white">Ephemeral Doctor Access Tokens</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Grant temporary, self-expiring record access tokens to clinicians without exposing master keys.
                  </p>
                </div>
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs">
                  <Clock className="w-4 h-4" />
                  <span>Auto-Revoke Daemon Running</span>
                </div>
              </div>

              {/* Create Session Form */}
              <form onSubmit={handleCreateSession} className="bg-slate-950 border border-slate-800 rounded-xl p-6 mb-8">
                <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center space-x-2">
                  <KeyRound className="w-4 h-4 text-indigo-400" />
                  <span>Issue New Clinical Access Token</span>
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Doctor Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Dr. Emily Thorne"
                      value={targetDoctor}
                      onChange={(e) => setTargetDoctor(e.target.value)}
                      required
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Specialty</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Oncology"
                      value={targetSpecialty}
                      onChange={(e) => setTargetSpecialty(e.target.value)}
                      required
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Duration (Minutes)</label>
                    <select 
                      value={durationMins}
                      onChange={(e) => setDurationMins(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                    >
                      <option value={15}>15 Minutes (Consult)</option>
                      <option value={60}>60 Minutes (Standard)</option>
                      <option value={240}>4 Hours (Surgery Day)</option>
                      <option value={1440}>24 Hours (Full Review)</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition shadow-md shadow-indigo-600/20 flex items-center justify-center space-x-2"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Generate Ephemeral Token</span>
                </button>
              </form>

              {/* Active Sessions List */}
              <div>
                <h3 className="text-md font-bold text-white mb-4">Active Clinician Sessions ({sessions.length})</h3>
                <div className="space-y-3">
                  {sessions.length === 0 ? (
                    <div className="text-center py-8 bg-slate-950 border border-slate-800 rounded-xl text-slate-500 text-sm">
                      No active clinical access tokens. All vaults secure.
                    </div>
                  ) : (
                    sessions.map((session) => (
                      <div key={session.token} className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-start space-x-3">
                          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mt-0.5">
                            <UserCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold text-white">{session.doctorName}</h4>
                              <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">{session.specialty}</span>
                            </div>
                            <div className="text-xs text-slate-400 mt-1 flex flex-wrap gap-x-4">
                              <span>Token: <code className="text-indigo-300 font-mono">{session.token}</code></span>
                              <span>Accesses: {session.accessCount}</span>
                              <span>Expires: {session.expiresAt.toLocaleTimeString()}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => revokeSession(session.token)}
                          className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-medium transition shrink-0"
                        >
                          Revoke Immediately
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FR-003 SUBSCRIPTION TAB */}
        {activeTab === 'subscription' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-mono text-indigo-400">FR-003</span>
                  <h2 className="text-2xl font-bold text-white">Tiered Subscription Enforcement</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Dynamic tier verification enforcing storage quotas, ZK proof priority, and family vault multi-sig.
                  </p>
                </div>
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs">
                  <Zap className="w-4 h-4" />
                  <span>Current Tier: {currentTier}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Free Tier */}
                <div className={`rounded-2xl p-6 border transition flex flex-col justify-between ${
                  currentTier === 'Free' ? 'bg-indigo-950/30 border-indigo-500 shadow-lg shadow-indigo-500/10' : 'bg-slate-950 border-slate-800'
                }`}>
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-white text-lg">Patient Free</h3>
                      {currentTier === 'Free' && <span className="text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full">Active</span>}
                    </div>
                    <p className="text-slate-400 text-xs mb-4">Essential personal medical storage with standard ZK proofs.</p>
                    <div className="text-3xl font-extrabold text-white mb-6">$0<span className="text-xs font-normal text-slate-400"> / month</span></div>
                    
                    <ul className="space-y-3 text-xs text-slate-300 mb-6">
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> 1 GB Encrypted Storage</li>
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> 2 Ephemeral Doctor Tokens</li>
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Standard ZK Verification</li>
                      <li className="flex items-center text-slate-500"><AlertTriangle className="w-4 h-4 text-slate-600 mr-2 shrink-0" /> No Family Vault Multi-Sig</li>
                    </ul>
                  </div>

                  <button 
                    onClick={() => setCurrentTier('Free')}
                    className={`w-full py-2.5 rounded-xl text-xs font-medium transition ${
                      currentTier === 'Free' ? 'bg-slate-800 text-slate-300 cursor-default' : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700'
                    }`}
                  >
                    {currentTier === 'Free' ? 'Current Plan' : 'Switch to Free'}
                  </button>
                </div>

                {/* Pro Tier */}
                <div className={`rounded-2xl p-6 border transition flex flex-col justify-between relative overflow-hidden ${
                  currentTier === 'Pro' ? 'bg-indigo-950/40 border-indigo-500 shadow-lg shadow-indigo-500/20' : 'bg-slate-950 border-slate-800'
                }`}>
                  <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-white text-lg">Pro Sovereign</h3>
                      {currentTier === 'Pro' && <span className="text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full">Active</span>}
                    </div>
                    <p className="text-slate-400 text-xs mb-4">Advanced cryptography and unlimited emergency doctor sharing.</p>
                    <div className="text-3xl font-extrabold text-white mb-6">$14<span className="text-xs font-normal text-slate-400"> / month</span></div>
                    
                    <ul className="space-y-3 text-xs text-slate-300 mb-6">
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> 50 GB Encrypted Storage</li>
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Unlimited Ephemeral Tokens</li>
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Priority ZK-SNARK Pipeline</li>
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Differential Privacy Analytics</li>
                    </ul>
                  </div>

                  <button 
                    onClick={() => setCurrentTier('Pro')}
                    className={`w-full py-2.5 rounded-xl text-xs font-medium transition ${
                      currentTier === 'Pro' ? 'bg-indigo-600 text-white cursor-default' : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700'
                    }`}
                  >
                    {currentTier === 'Pro' ? 'Current Plan' : 'Switch to Pro'}
                  </button>
                </div>

                {/* Enterprise / Family Vault Tier */}
                <div className={`rounded-2xl p-6 border transition flex flex-col justify-between ${
                  currentTier === 'Enterprise' ? 'bg-indigo-950/30 border-indigo-500 shadow-lg shadow-indigo-500/10' : 'bg-slate-950 border-slate-800'
                }`}>
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-white text-lg">Family & Hospital</h3>
                      {currentTier === 'Enterprise' && <span className="text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full">Active</span>}
                    </div>
                    <p className="text-slate-400 text-xs mb-4">Multi-signature family vaults and hospital EHR integration.</p>
                    <div className="text-3xl font-extrabold text-white mb-6">$49<span className="text-xs font-normal text-slate-400"> / month</span></div>
                    
                    <ul className="space-y-3 text-xs text-slate-300 mb-6">
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> 500 GB Encrypted Storage</li>
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Family Vault Multi-Sig (Up to 5)</li>
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Direct FHIR / HL7 EHR Sync</li>
                      <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Dedicated HSM Key Custody</li>
                    </ul>
                  </div>

                  <button 
                    onClick={() => setCurrentTier('Enterprise')}
                    className={`w-full py-2.5 rounded-xl text-xs font-medium transition ${
                      currentTier === 'Enterprise' ? 'bg-slate-800 text-slate-300 cursor-default' : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700'
                    }`}
                  >
                    {currentTier === 'Enterprise' ? 'Current Plan' : 'Switch to Enterprise'}
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* FR-004 ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-mono text-indigo-400">FR-004</span>
                  <h2 className="text-2xl font-bold text-white">Privacy-Aware Federated Analytics</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Contribute anonymized health trend insights to clinical research using Laplace noise injection ($\epsilon$-privacy).
                  </p>
                </div>
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs">
                  <Activity className="w-4 h-4" />
                  <span>Queries Processed: {analyticsQueryCount}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                
                {/* Controls Card */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-4">Differential Privacy Settings</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-300">Contribute Anonymized Telemetry</span>
                        <button 
                          onClick={() => setDifferentialPrivacy(!differentialPrivacy)}
                          className={`w-11 h-6 flex items-center rounded-full p-1 transition ${differentialPrivacy ? 'bg-indigo-600' : 'bg-slate-800'}`}
                        >
                          <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${differentialPrivacy ? 'translate-x-5' : 'translate-x-0'}`}></div>
                        </button>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs text-slate-400 mb-1">
                          <span>Epsilon Privacy Budget ($\epsilon$)</span>
                          <span className="text-indigo-400 font-mono">{epsilonValue}</span>
                        </div>
                        <input 
                          type="range" 
                          min="0.1" 
                          max="2.0" 
                          step="0.1"
                          value={epsilonValue}
                          onChange={(e) => setEpsilonValue(Number(e.target.value))}
                          disabled={!differentialPrivacy}
                          className="w-full accent-indigo-500 cursor-pointer"
                        />
                        <p className="text-[10px] text-slate-500 mt-1">Lower epsilon = stronger privacy guarantee, higher noise injection.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800">
                    <button 
                      onClick={() => setAnalyticsQueryCount(c => c + 1)}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-lg transition"
                    >
                      Run Synthetic Research Query
                    </button>
                  </div>
                </div>

                {/* Chart Visualization Card */}
                <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-semibold text-white">Global Cardiovascular Recovery Trends</h3>
                      <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {differentialPrivacy ? `Laplace Noise Active (ε=${epsilonValue})` : 'Raw Unmasked Mode'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mb-6">
                      Aggregated across 45,000+ patient nodes without exposing individual records or biometric identifiers.
                    </p>

                    {/* Simulated SVG Chart */}
                    <div className="h-48 w-full flex items-end justify-between gap-2 px-2 pt-6 pb-2 border-b border-slate-800">
                      {[40, 55, 48, 70, 65, 85, 90, 82, 95, 88, 92, 98].map((val, idx) => {
                        const noise = differentialPrivacy ? (Math.sin(idx * 43) * (2.2 / epsilonValue)) : 0;
                        const heightPct = Math.min(Math.max(val + noise, 15), 100);
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative">
                            <div className="absolute -top-8 bg-slate-900 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition pointer-events-none font-mono">
                              {Math.round(heightPct)}%
                            </div>
                            <div 
                              className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t transition-all duration-500 group-hover:from-indigo-500 group-hover:to-indigo-300"
                              style={{ height: `${heightPct}%` }}
                            ></div>
                            <span className="text-[10px] text-slate-500 mt-2">M{idx+1}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 mt-4">
                    <span className="flex items-center">
                      <Database className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                      Federated Node Consensus: 99.98%
                    </span>
                    <span className="font-mono text-indigo-300">Zero PII Leakage Verified</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ARCHITECTURE & DEVELOPER PORTFOLIO TAB */}
        {activeTab === 'architecture' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-mono text-indigo-400">BRD-2026-3026 Architecture</span>
                  <h2 className="text-2xl font-bold text-white">System Specification & Tech Stack</h2>
                  <p className="text-slate-400 text-sm mt-1">
                    Technical blueprint and portfolio overview for the VitaSphere secure medical exchange platform.
                  </p>
                </div>
                <div className="hidden sm:flex items-center space-x-2">
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center space-x-1.5 transition"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center space-x-2">
                    <Terminal className="w-4 h-4 text-indigo-400" />
                    <span>Frontend & Cryptography Stack</span>
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-300 font-mono">
                    <li className="flex items-center justify-between p-2 rounded bg-slate-900">
                      <span>Framework:</span>
                      <span className="text-indigo-300">React 18 + TypeScript</span>
                    </li>
                    <li className="flex items-center justify-between p-2 rounded bg-slate-900">
                      <span>Build Tool:</span>
                      <span className="text-indigo-300">Vite 5</span>
                    </li>
                    <li className="flex items-center justify-between p-2 rounded bg-slate-900">
                      <span>Styling:</span>
                      <span className="text-indigo-300">TailwindCSS</span>
                    </li>
                    <li className="flex items-center justify-between p-2 rounded bg-slate-900">
                      <span>Icons:</span>
                      <span className="text-indigo-300">Lucide React</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-indigo-400" />
                    <span>Security & Compliance Highlights</span>
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-300">
                    <li className="flex items-center space-x-2 p-2 rounded bg-slate-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>HIPAA & GDPR Compliant Data Architecture</span>
                    </li>
                    <li className="flex items-center space-x-2 p-2 rounded bg-slate-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Client-side AES-GCM + ZK-SNARK proof generation</span>
                    </li>
                    <li className="flex items-center space-x-2 p-2 rounded bg-slate-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Ephemeral token lifecycle with auto-revocation</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                <h3 className="text-sm font-semibold text-white mb-3">Quick Start Development Commands</h3>
                <pre className="bg-slate-900 text-indigo-300 p-4 rounded-lg text-xs font-mono overflow-x-auto">
{`# Install dependencies
npm install

# Start Vite development server
npm run dev

# Run type check and production build
npm run build

# Run test suite
npm test`}
                </pre>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 VitaSphere Platform. BRD-2026-3026 Portfolio Implementation.</p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-slate-400 transition cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 transition cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 transition cursor-pointer">Security Whitepaper</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
