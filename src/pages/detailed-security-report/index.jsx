import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import TabNavigation from '../../components/ui/TabNavigation';
import ExportControls from '../../components/ui/ExportControls';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ReportOverview from './components/ReportOverview';
import DomainAnalysis from './components/DomainAnalysis';
import SSLAnalysis from './components/SSLAnalysis';
import SecurityHeaders from './components/SecurityHeaders';
import URLAudit from './components/URLAudit';
import ReputationFactors from './components/ReputationFactors';

const DetailedSecurityReport = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [reportData, setReportData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [exportFormats] = useState(['PDF', 'CSV', 'JSON', 'XML']);

  // Mock report data
  const mockReportData = {
    url: "https://example.com",
    scanId: "scan_2025_09_23_043356",
    timestamp: "2025-09-23T04:33:56.143Z",
    verdict: "Safe",
    confidence: 92,
    reputationScore: 85,
    analysisSource: "Verified by Gemini"
  };

  useEffect(() => {
    // Simulate loading report data
    const loadReportData = async () => {
      setIsLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      setReportData(mockReportData);
      setIsLoading(false);
    };

    loadReportData();
  }, []);

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'FileText',
      description: 'Executive summary and key findings'
    },
    {
      id: 'domain',
      label: 'Domain Analysis',
      icon: 'Globe',
      description: 'Registration details and DNS information'
    },
    {
      id: 'ssl',
      label: 'SSL/TLS Details',
      icon: 'Lock',
      description: 'Certificate validation and encryption analysis'
    },
    {
      id: 'headers',
      label: 'Security Headers',
      icon: 'Shield',
      description: 'HTTP security headers assessment'
    },
    {
      id: 'url',
      label: 'URL Structure Audit',
      icon: 'Link',
      description: 'URL security and structure analysis'
    },
    {
      id: 'reputation',
      label: 'Reputation Factors',
      icon: 'Award',
      description: 'Comprehensive reputation scoring'
    }
  ];

  const handleExport = async (exportOptions) => {
    console.log('Exporting report:', exportOptions);
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create mock download
    const filename = `security-report-${mockReportData?.scanId}.${exportOptions?.format?.toLowerCase()}`;
    console.log(`Report exported as ${filename}`);
  };

  const renderTabContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading detailed security report...</p>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'overview':
        return <ReportOverview reportData={reportData} />;
      case 'domain':
        return <DomainAnalysis domainData={null} />;
      case 'ssl':
        return <SSLAnalysis sslData={null} />;
      case 'headers':
        return <SecurityHeaders headersData={null} />;
      case 'url':
        return <URLAudit auditData={null} />;
      case 'reputation':
        return <ReputationFactors reputationData={null} />;
      default:
        return <ReportOverview reportData={reportData} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Detailed Security Report - CyberSentinel</title>
        <meta name="description" content="Comprehensive security analysis results with in-depth findings and technical details for cybersecurity professionals." />
      </Helmet>
      <Header />
      <TabNavigation />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    Detailed Security Report
                  </h1>
                  <p className="text-muted-foreground">
                    Comprehensive analysis results with in-depth security findings and technical details
                  </p>
                </div>
                {reportData && (
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Report ID</p>
                    <p className="text-sm font-mono text-foreground">{reportData?.scanId}</p>
                  </div>
                )}
              </div>

              {/* Quick Stats */}
              {reportData && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Globe" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Analyzed URL</span>
                    </div>
                    <p className="text-sm font-mono text-foreground truncate">{reportData?.url}</p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Shield" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Security Verdict</span>
                    </div>
                    <p className={`text-sm font-semibold ${
                      reportData?.verdict === 'Safe' ? 'text-success' : 'text-error'
                    }`}>
                      {reportData?.verdict}
                    </p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Award" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Reputation Score</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground">{reportData?.reputationScore}/100</p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Clock" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Scan Time</span>
                    </div>
                    <p className="text-sm text-foreground">
                      {new Date(reportData.timestamp)?.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Tab Navigation */}
            <div className="mb-6">
              <div className="border-b border-border">
                <nav className="flex space-x-8 overflow-x-auto">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                        activeTab === tab?.id
                          ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                      }`}
                    >
                      <Icon name={tab?.icon} size={16} />
                      <span>{tab?.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-card border border-border rounded-lg">
              <div className="p-6">
                {renderTabContent()}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 space-y-6">
            {/* Export Controls */}
            <ExportControls
              reportData={reportData}
              availableFormats={exportFormats}
              onExport={handleExport}
              disabled={isLoading}
            />

            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center space-x-2">
                <Icon name="Zap" size={16} />
                <span>Quick Actions</span>
              </h3>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  fullWidth
                  iconName="RefreshCw"
                  iconPosition="left"
                  iconSize={16}
                  disabled={isLoading}
                >
                  Re-scan URL
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Share"
                  iconPosition="left"
                  iconSize={16}
                  disabled={isLoading}
                >
                  Share Report
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Bookmark"
                  iconPosition="left"
                  iconSize={16}
                  disabled={isLoading}
                >
                  Save Report
                </Button>
              </div>
            </div>

            {/* Report Summary */}
            {reportData && (
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center space-x-2">
                  <Icon name="Info" size={16} />
                  <span>Report Summary</span>
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Analysis Source:</span>
                    <span className="text-foreground">{reportData?.analysisSource}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Confidence Level:</span>
                    <span className="text-foreground">{reportData?.confidence}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Report Generated:</span>
                    <span className="text-foreground">
                      {new Date(reportData.timestamp)?.toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Help & Support */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center space-x-2">
                <Icon name="HelpCircle" size={16} />
                <span>Help & Support</span>
              </h3>
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  fullWidth
                  iconName="Book"
                  iconPosition="left"
                  iconSize={16}
                  className="justify-start text-xs"
                >
                  Understanding Reports
                </Button>
                <Button
                  variant="ghost"
                  fullWidth
                  iconName="MessageCircle"
                  iconPosition="left"
                  iconSize={16}
                  className="justify-start text-xs"
                >
                  Contact Support
                </Button>
                <Button
                  variant="ghost"
                  fullWidth
                  iconName="FileQuestion"
                  iconPosition="left"
                  iconSize={16}
                  className="justify-start text-xs"
                >
                  FAQ
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedSecurityReport;