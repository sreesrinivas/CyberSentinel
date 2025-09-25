import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import TabNavigation from '../../components/ui/TabNavigation';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ArchitectureOverview from './components/ArchitectureOverview';
import APIIntegrationFlow from './components/APIIntegrationFlow';
import MLFallbackSystem from './components/MLFallbackSystem';
import TechnicalSpecifications from './components/TechnicalSpecifications';
import IntegrationGuide from './components/IntegrationGuide';

const SystemArchitectureGuide = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [scrollProgress, setScrollProgress] = useState(0);

  const sections = [
    {
      id: 'overview',
      title: 'Architecture Overview',
      description: 'High-level system architecture and components',
      icon: 'Layout',
      component: ArchitectureOverview
    },
    {
      id: 'api-flow',
      title: 'API Integration Flow',
      description: 'Google Gemini API workflow and processing',
      icon: 'Globe',
      component: APIIntegrationFlow
    },
    {
      id: 'ml-fallback',
      title: 'ML Fallback System',
      description: 'Local machine learning model and fallback mechanisms',
      icon: 'Cpu',
      component: MLFallbackSystem
    },
    {
      id: 'specifications',
      title: 'Technical Specifications',
      description: 'API endpoints, security protocols, and algorithms',
      icon: 'Settings',
      component: TechnicalSpecifications
    },
    {
      id: 'integration',
      title: 'Integration Guide',
      description: 'Developer resources and code examples',
      icon: 'Code',
      component: IntegrationGuide
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement?.scrollHeight - window.innerHeight;
      const progress = (window.pageYOffset / totalHeight) * 100;
      setScrollProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const ActiveComponent = sections?.find(section => section?.id === activeSection)?.component || ArchitectureOverview;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>System Architecture Guide - CyberSentinel</title>
        <meta name="description" content="Comprehensive technical documentation covering CyberSentinel's system architecture, API integration, ML fallback capabilities, and developer resources." />
        <meta name="keywords" content="cybersecurity, system architecture, API integration, machine learning, security analysis, technical documentation" />
      </Helmet>
      <Header />
      <TabNavigation />
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-muted z-50">
        <div 
          className="h-full bg-primary transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-80 lg:flex-shrink-0">
            <div className="sticky top-32 space-y-6">
              {/* Page Header */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                    <Icon name="BookOpen" size={24} className="text-primary" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">System Architecture</h1>
                    <p className="text-sm text-muted-foreground">Technical Documentation</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Comprehensive guide to CyberSentinel's technical infrastructure, API integration, and ML capabilities.
                </p>
              </div>

              {/* Section Navigation */}
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                  Sections
                </h3>
                <nav className="space-y-2">
                  {sections?.map((section) => (
                    <button
                      key={section?.id}
                      onClick={() => scrollToSection(section?.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                        activeSection === section?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                    >
                      <Icon name={section?.icon} size={16} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{section?.title}</div>
                        <div className="text-xs opacity-75 truncate">{section?.description}</div>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Quick Actions */}
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="Download"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Download PDF
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="Share"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Share Guide
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="ExternalLink"
                    iconPosition="left"
                    iconSize={14}
                  >
                    API Docs
                  </Button>
                </div>
              </div>

              {/* System Status */}
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                  System Status
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">API Status</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                      <span className="text-xs text-success font-medium">Operational</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">ML Fallback</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                      <span className="text-xs text-success font-medium">Ready</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Response Time</span>
                    <span className="text-xs text-foreground font-medium">~8.2s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="space-y-12">
              {sections?.map((section) => (
                <section
                  key={section?.id}
                  id={section?.id}
                  className="scroll-mt-32"
                >
                  <section.component />
                </section>
              ))}
            </div>

            {/* Footer Navigation */}
            <div className="flex items-center justify-between mt-16 pt-8 border-t border-border">
              <div className="text-sm text-muted-foreground">
                Last updated: {new Date()?.toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="ArrowLeft"
                  iconPosition="left"
                  iconSize={14}
                  onClick={() => window.history?.back()}
                >
                  Back
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  iconName="ArrowRight"
                  iconPosition="right"
                  iconSize={14}
                  onClick={() => scrollToSection('overview')}
                >
                  Back to Top
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemArchitectureGuide;