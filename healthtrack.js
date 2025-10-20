const { useState, useEffect } = React;

// Lucide React Icons as inline SVG components
const Activity = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const UserPlus = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
    </svg>
);

const Users = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const Clock = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const AlertCircle = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const CheckCircle = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const List = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const Calendar = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const Download = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const FileSpreadsheet = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

const Healthtrack = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [patients, setPatients] = useState([]);
  const [queue, setQueue] = useState([]);
  const [visitLog, setVisitLog] = useState([]);
  const [showAddPatient, setShowAddPatient] = useState(false);

  useEffect(() => {
    const savedQueue = JSON.parse(localStorage.getItem('healthtrack_queue') || '[]');
    const savedVisitLog = JSON.parse(localStorage.getItem('healthtrack_visitlog') || '[]');
    const savedPatients = JSON.parse(localStorage.getItem('healthtrack_patients') || '[]');
    
    setQueue(savedQueue);
    setVisitLog(savedVisitLog);
    setPatients(savedPatients);
  }, []);

  useEffect(() => {
    localStorage.setItem('healthtrack_queue', JSON.stringify(queue));
  }, [queue]);

  useEffect(() => {
    localStorage.setItem('healthtrack_visitlog', JSON.stringify(visitLog));
  }, [visitLog]);

  useEffect(() => {
    localStorage.setItem('healthtrack_patients', JSON.stringify(patients));
  }, [patients]);

  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    gender: '',
    contact: '',
    address: '',
    priority: 'Regular',
    chiefComplaint: ''
  });

  const priorityLevels = {
    Emergency: { color: 'bg-red-500', textColor: 'text-red-700', bgLight: 'bg-red-50', border: 'border-red-200', weight: 1 },
    Urgent: { color: 'bg-orange-500', textColor: 'text-orange-700', bgLight: 'bg-orange-50', border: 'border-orange-200', weight: 2 },
    Regular: { color: 'bg-green-500', textColor: 'text-green-700', bgLight: 'bg-green-50', border: 'border-green-200', weight: 3 }
  };

  const addToQueue = () => {
    if (!newPatient.name || !newPatient.age || !newPatient.chiefComplaint) {
      alert('Please fill in all required fields (Name, Age, Chief Complaint)');
      return;
    }

    const patient = {
      id: Date.now(),
      ...newPatient,
      queueNumber: queue.length + 1,
      timestamp: new Date().toISOString(),
      status: 'Waiting'
    };

    const updatedQueue = [...queue, patient].sort((a, b) => {
      if (priorityLevels[a.priority].weight !== priorityLevels[b.priority].weight) {
        return priorityLevels[a.priority].weight - priorityLevels[b.priority].weight;
      }
      return new Date(a.timestamp) - new Date(b.timestamp);
    });

    setQueue(updatedQueue);
    setPatients([...patients, patient]);
    
    setNewPatient({
      name: '',
      age: '',
      gender: '',
      contact: '',
      address: '',
      priority: 'Regular',
      chiefComplaint: ''
    });
    setShowAddPatient(false);
    setActiveTab('queue');
  };

  const markAsServed = (patientId) => {
    const patient = queue.find(p => p.id === patientId);
    if (patient) {
      const visit = {
        ...patient,
        servedAt: new Date().toISOString(),
        status: 'Completed'
      };
      
      setVisitLog([visit, ...visitLog]);
      setQueue(queue.filter(p => p.id !== patientId));
    }
  };

  const removeFromQueue = (patientId) => {
    if (window.confirm('Remove this patient from queue?')) {
      setQueue(queue.filter(p => p.id !== patientId));
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const exportToCSV = (data, filename) => {
    if (data.length === 0) {
      alert('No data to export');
      return;
    }

    const headers = ['Date', 'Time', 'Patient Name', 'Age', 'Gender', 'Contact', 'Address', 'Priority', 'Chief Complaint', 'Status'];
    const csvRows = [headers.join(',')];

    data.forEach(item => {
      const row = [
        formatDate(item.servedAt || item.timestamp),
        formatTime(item.servedAt || item.timestamp),
        `"${item.name}"`,
        item.age,
        item.gender || 'N/A',
        item.contact || 'N/A',
        `"${item.address || 'N/A'}"`,
        item.priority,
        `"${item.chiefComplaint}"`,
        item.status
      ];
      csvRows.push(row.join(','));
    });

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const exportToExcel = (data, filename) => {
    if (data.length === 0) {
      alert('No data to export');
      return;
    }

    const worksheetData = data.map(item => ({
      'Date': formatDate(item.servedAt || item.timestamp),
      'Time': formatTime(item.servedAt || item.timestamp),
      'Patient Name': item.name,
      'Age': item.age,
      'Gender': item.gender || 'N/A',
      'Contact': item.contact || 'N/A',
      'Address': item.address || 'N/A',
      'Priority': item.priority,
      'Chief Complaint': item.chiefComplaint,
      'Status': item.status
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');

    worksheet['!cols'] = [
      { wch: 12 }, { wch: 10 }, { wch: 20 }, { wch: 8 }, { wch: 10 },
      { wch: 15 }, { wch: 25 }, { wch: 12 }, { wch: 30 }, { wch: 12 }
    ];

    XLSX.writeFile(workbook, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const exportDailySummary = () => {
    const today = new Date().toDateString();
    const todayVisits = visitLog.filter(v => new Date(v.servedAt).toDateString() === today);
    
    if (todayVisits.length === 0) {
      alert('No visits recorded for today');
      return;
    }

    const summaryData = [
      { 'Report Type': 'Daily Summary', 'Date': formatDate(new Date()), 'Generated': new Date().toLocaleString() },
      {},
      { 'Metric': 'Total Patients Served', 'Count': todayVisits.length },
      { 'Metric': 'Emergency Cases', 'Count': todayVisits.filter(v => v.priority === 'Emergency').length },
      { 'Metric': 'Urgent Cases', 'Count': todayVisits.filter(v => v.priority === 'Urgent').length },
      { 'Metric': 'Regular Cases', 'Count': todayVisits.filter(v => v.priority === 'Regular').length },
      {},
      { 'Patient Name': 'PATIENT DETAILS' }
    ];

    todayVisits.forEach(visit => {
      summaryData.push({
        'Patient Name': visit.name,
        'Age': visit.age,
        'Priority': visit.priority,
        'Chief Complaint': visit.chiefComplaint,
        'Time Served': formatTime(visit.servedAt)
      });
    });

    const worksheet = XLSX.utils.json_to_sheet(summaryData, { skipHeader: true });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Daily Summary');

    worksheet['!cols'] = [{ wch: 20 }, { wch: 15 }, { wch: 15 }, { wch: 35 }, { wch: 12 }];

    XLSX.writeFile(workbook, `Daily_Summary_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const stats = {
    waiting: queue.length,
    emergency: queue.filter(p => p.priority === 'Emergency').length,
    urgent: queue.filter(p => p.priority === 'Urgent').length,
    served: visitLog.filter(v => new Date(v.servedAt).toDateString() === new Date().toDateString()).length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Same as before */}
      <div className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Activity className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Healthtrack</h1>
                <p className="text-blue-100 text-sm">Barangay Health Clinic Management System</p>
              </div>
            </div>
            <button
              onClick={() => setShowAddPatient(true)}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center space-x-2"
            >
              <UserPlus className="w-5 h-5" />
              <span>Add Patient</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            {['dashboard', 'queue', 'visitLog', 'reports'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 font-medium transition-colors relative ${
                  activeTab === tab ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab === 'dashboard' && 'Dashboard'}
                {tab === 'queue' && 'Queue Management'}
                {tab === 'visitLog' && 'Visit Log'}
                {tab === 'reports' && 'Reports'}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Patients Waiting</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{stats.waiting}</p>
                  </div>
                  <Users className="w-12 h-12 text-blue-500 opacity-20" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Emergency Cases</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{stats.emergency}</p>
                  </div>
                  <AlertCircle className="w-12 h-12 text-red-500 opacity-20" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Urgent Cases</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{stats.urgent}</p>
                  </div>
                  <Clock className="w-12 h-12 text-orange-500 opacity-20" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Served Today</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{stats.served}</p>
                  </div>
                  <CheckCircle className="w-12 h-12 text-green-500 opacity-20" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Current Queue</h3>
              {queue.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No patients in queue</p>
              ) : (
                <div className="space-y-3">
                  {queue.slice(0, 5).map((patient, index) => (
                    <div key={patient.id} className={`p-4 rounded-lg border-2 ${priorityLevels[patient.priority].border} ${priorityLevels[patient.priority].bgLight}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">{patient.name}</p>
                            <p className="text-sm text-gray-600">{patient.chiefComplaint}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${priorityLevels[patient.priority].color} text-white`}>
                          {patient.priority}
                        </span>
                      </div>
                    </div>
                  ))}
                  {queue.length > 5 && (
                    <button
                      onClick={() => setActiveTab('queue')}
                      className="w-full text-center text-blue-600 hover:text-blue-700 font-medium py-2"
                    >
                      View all {queue.length} patients →
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Queue Management */}
        {activeTab === 'queue' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">Queue Management</h2>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-600">
                  Total: <span className="font-semibold">{queue.length}</span> patients
                </div>
                {queue.length > 0 && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => exportToCSV(queue, 'Current_Queue')}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 text-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span>Export CSV</span>
                    </button>
                    <button
                      onClick={() => exportToExcel(queue, 'Current_Queue')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 text-sm"
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                      <span>Export Excel</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {queue.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <List className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No patients in queue</p>
                <p className="text-gray-400 text-sm mt-2">Add a patient to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {queue.map((patient, index) => (
                  <div key={patient.id} className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${priorityLevels[patient.priority].border}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex space-x-4 flex-1">
                        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center font-bold text-white text-lg">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold text-gray-800">{patient.name}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${priorityLevels[patient.priority].color} text-white`}>
                              {patient.priority}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Age:</span>
                              <span className="ml-2 text-gray-800 font-medium">{patient.age} years</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Gender:</span>
                              <span className="ml-2 text-gray-800 font-medium">{patient.gender || 'N/A'}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Contact:</span>
                              <span className="ml-2 text-gray-800 font-medium">{patient.contact || 'N/A'}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Time:</span>
                              <span className="ml-2 text-gray-800 font-medium">{formatTime(patient.timestamp)}</span>
                            </div>
                          </div>
                          <div className="mt-3">
                            <span className="text-gray-600 text-sm">Chief Complaint:</span>
                            <p className="text-gray-800 mt-1">{patient.chiefComplaint}</p>
                          </div>
                          {patient.address && (
                            <div className="mt-2">
                              <span className="text-gray-600 text-sm">Address:</span>
                              <p className="text-gray-800">{patient.address}</p>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2 ml-4">
                        <button
                          onClick={() => markAsServed(patient.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Mark Served</span>
                        </button>
                        <button
                          onClick={() => removeFromQueue(patient.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Visit Log */}
        {activeTab === 'visitLog' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">Visit Log</h2>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-600">
                  Total Visits: <span className="font-semibold">{visitLog.length}</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => exportToCSV(visitLog, 'Visit_Log')}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => exportToExcel(visitLog, 'Visit_Log')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Export Excel</span>
                  </button>
                  <button
                    onClick={exportDailySummary}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Daily Summary</span>
                  </button>
                </div>
              </div>
            </div>

            {visitLog.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No visit records yet</p>
                <p className="text-gray-400 text-sm mt-2">Completed patient visits will appear here</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Time</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Patient Name</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Age</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Priority</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Chief Complaint</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {visitLog.map((visit) => (
                        <tr key={visit.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            {formatDate(visit.servedAt)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            {formatTime(visit.servedAt)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {visit.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                            {visit.age}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${priorityLevels[visit.priority].color} text-white`}>
                              {visit.priority}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-800">
                            {visit.chiefComplaint}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Reports */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Reports & Export</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Complete Visit Log</h3>
                    <p className="text-sm text-gray-600">Export all patient visit records</p>
                  </div>
                  <FileSpreadsheet className="w-8 h-8 text-blue-500" />
                </div>
                <div className="mb-4">
                  <p className="text-2xl font-bold text-gray-800">{visitLog.length}</p>
                  <p className="text-sm text-gray-600">Total Records</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => exportToCSV(visitLog, 'Complete_Visit_Log')}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>CSV</span>
                  </button>
                  <button
                    onClick={() => exportToExcel(visitLog, 'Complete_Visit_Log')}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Excel</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-orange-500">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Current Queue</h3>
                    <p className="text-sm text-gray-600">Export patients currently waiting</p>
                  </div>
                  <Users className="w-8 h-8 text-orange-500" />
                </div>
                <div className="mb-4">
                  <p className="text-2xl font-bold text-gray-800">{queue.length}</p>
                  <p className="text-sm text-gray-600">Patients Waiting</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => exportToCSV(queue, 'Current_Queue')}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    disabled={queue.length === 0}
                  >
                    <Download className="w-4 h-4" />
                    <span>CSV</span>
                  </button>
                  <button
                    onClick={() => exportToExcel(queue, 'Current_Queue')}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    disabled={queue.length === 0}
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Excel</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-purple-500">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Daily Summary</h3>
                    <p className="text-sm text-gray-600">Today's statistics and patient list</p>
                  </div>
                  <Calendar className="w-8 h-8 text-purple-500" />
                </div>
                <div className="mb-4">
                  <p className="text-2xl font-bold text-gray-800">{stats.served}</p>
                  <p className="text-sm text-gray-600">Patients Served Today</p>
                </div>
                <button
                  onClick={exportDailySummary}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Export Daily Summary</span>
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-red-500">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Priority Cases</h3>
                    <p className="text-sm text-gray-600">Emergency and urgent cases</p>
                  </div>
                  <AlertCircle className="w-8 h-8 text-red-500" />
                </div>
                <div className="mb-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xl font-bold text-red-600">{visitLog.filter(v => v.priority === 'Emergency').length}</p>
                    <p className="text-xs text-gray-600">Emergency</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-orange-600">{visitLog.filter(v => v.priority === 'Urgent').length}</p>
                    <p className="text-xs text-gray-600">Urgent</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      const priorityCases = visitLog.filter(v => v.priority === 'Emergency' || v.priority === 'Urgent');
                      exportToCSV(priorityCases, 'Priority_Cases');
                    }}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>CSV</span>
                  </button>
                  <button
                    onClick={() => {
                      const priorityCases = visitLog.filter(v => v.priority === 'Emergency' || v.priority === 'Urgent');
                      exportToExcel(priorityCases, 'Priority_Cases');
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 text-sm"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Excel</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
                <FileSpreadsheet className="w-5 h-5 mr-2" />
                Report Information
              </h3>
              <div className="text-sm text-blue-800 space-y-1">
                <p>• <strong>CSV Format:</strong> Compatible with Excel, Google Sheets, and other spreadsheet applications</p>
                <p>• <strong>Excel Format:</strong> Formatted spreadsheet with proper column widths and styling</p>
                <p>• <strong>Daily Summary:</strong> Includes statistics and complete patient list for today</p>
                <p>• <strong>Priority Cases:</strong> Filtered report containing only Emergency and Urgent cases</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Report Statistics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-800">{visitLog.length}</p>
                  <p className="text-sm text-gray-600 mt-1">Total Visits</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-800">{queue.length}</p>
                  <p className="text-sm text-gray-600 mt-1">In Queue</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-800">{stats.served}</p>
                  <p className="text-sm text-gray-600 mt-1">Today's Visits</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-800">{patients.length}</p>
                  <p className="text-sm text-gray-600 mt-1">Total Patients</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Patient Modal */}
      {showAddPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h3 className="text-xl font-bold text-gray-800">Add New Patient</h3>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Patient Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Juan Dela Cruz"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Age <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={newPatient.age}
                    onChange={(e) => setNewPatient({...newPatient, age: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="25"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select
                    value={newPatient.gender}
                    onChange={(e) => setNewPatient({...newPatient, gender: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                  <input
                    type="tel"
                    value={newPatient.contact}
                    onChange={(e) => setNewPatient({...newPatient, contact: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="09XX XXX XXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  value={newPatient.address}
                  onChange={(e) => setNewPatient({...newPatient, address: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Barangay, City"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority Level <span className="text-red-500">*</span>
                </label>
                <select
                  value={newPatient.priority}
                  onChange={(e) => setNewPatient({...newPatient, priority: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Regular">Regular - Non-urgent cases</option>
                  <option value="Urgent">Urgent - Needs prompt attention</option>
                  <option value="Emergency">Emergency - Critical condition</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Chief Complaint <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={newPatient.chiefComplaint}
                  onChange={(e) => setNewPatient({...newPatient, chiefComplaint: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="3"
                  placeholder="Describe the patient's symptoms or reason for visit"
                />
              </div>
            </div>

            <div className="p-6 border-t bg-gray-50 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowAddPatient(false);
                  setNewPatient({
                    name: '', age: '', gender: '', contact: '', address: '',
                    priority: 'Regular', chiefComplaint: ''
                  });
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addToQueue}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
              >
                Add to Queue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

ReactDOM.render(<Healthtrack />, document.getElementById('root'));
