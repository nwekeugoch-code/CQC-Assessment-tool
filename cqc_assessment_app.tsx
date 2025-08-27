import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, XCircle, Clock, Star, Download, Save, ArrowRight, ArrowLeft, FileText } from 'lucide-react';

const CQCAssessmentApp = () => {
  const [currentDomain, setCurrentDomain] = useState('safe');
  const [assessmentData, setAssessmentData] = useState({});
  const [progress, setProgress] = useState({});
  const [facilityInfo, setFacilityInfo] = useState({
    name: '',
    type: 'Residential Care',
    bedCount: '',
    manager: '',
    registrationNumber: ''
  });
  const [showResults, setShowResults] = useState(false);

  // CQC Domains and Questions
  const cqcDomains = {
    safe: {
      title: 'Safe',
      subtitle: 'Are people protected from abuse and avoidable harm?',
      color: '#dc2626',
      questions: [
        {
          id: 'safe-1',
          category: 'Safeguarding',
          question: 'Do staff understand how to protect people from abuse and the service works well with other agencies to do so?',
          keyLines: ['Staff training records', 'Safeguarding policies', 'Incident reporting'],
          weight: 'high'
        },
        {
          id: 'safe-2',
          category: 'Risk Assessment',
          question: 'Are risks to people assessed and their safety monitored and managed so they are supported to stay safe?',
          keyLines: ['Risk assessments', 'Care plans', 'Environmental safety'],
          weight: 'high'
        },
        {
          id: 'safe-3',
          category: 'Staffing',
          question: 'Are there sufficient numbers of suitable staff to keep people safe?',
          keyLines: ['Staffing rotas', 'Dependency assessments', 'Recruitment processes'],
          weight: 'high'
        },
        {
          id: 'safe-4',
          category: 'Medicine Management',
          question: 'Do people receive their medicines safely?',
          keyLines: ['MAR charts', 'Medicine storage', 'Staff competency'],
          weight: 'critical'
        },
        {
          id: 'safe-5',
          category: 'Infection Control',
          question: 'Are lessons learned when things go wrong and is good practice shared?',
          keyLines: ['IPC policies', 'Hand hygiene', 'Outbreak management'],
          weight: 'medium'
        }
      ]
    },
    effective: {
      title: 'Effective',
      subtitle: 'Do people achieve good outcomes from their care and treatment?',
      color: '#2563eb',
      questions: [
        {
          id: 'effective-1',
          category: 'Assessment and Planning',
          question: 'Are people\'s needs assessed and their care, treatment and support delivered in line with current legislation?',
          keyLines: ['Care assessments', 'Care plans', 'Regular reviews'],
          weight: 'high'
        },
        {
          id: 'effective-2',
          category: 'Nutrition and Hydration',
          question: 'Are people supported to live healthier lives and have their nutritional needs met?',
          keyLines: ['Nutrition assessments', 'Weight monitoring', 'Food and fluid charts'],
          weight: 'high'
        },
        {
          id: 'effective-3',
          category: 'Healthcare',
          question: 'Do people have access to healthcare services and receive ongoing healthcare support?',
          keyLines: ['GP access', 'Health appointments', 'Health monitoring'],
          weight: 'medium'
        },
        {
          id: 'effective-4',
          category: 'Mental Capacity',
          question: 'Are staff working within the principles of the Mental Capacity Act?',
          keyLines: ['MCA assessments', 'Best interests decisions', 'DoLS applications'],
          weight: 'critical'
        },
        {
          id: 'effective-5',
          category: 'Staff Training',
          question: 'Do staff have the skills, knowledge and experience to deliver effective care?',
          keyLines: ['Training matrix', 'Competency assessments', 'Supervision records'],
          weight: 'high'
        }
      ]
    },
    caring: {
      title: 'Caring',
      subtitle: 'Are staff kind and compassionate?',
      color: '#059669',
      questions: [
        {
          id: 'caring-1',
          category: 'Dignity and Respect',
          question: 'Do staff treat people with kindness, respect and compassion?',
          keyLines: ['Observations', 'Resident feedback', 'Staff behavior'],
          weight: 'high'
        },
        {
          id: 'caring-2',
          category: 'Privacy',
          question: 'Do staff respect people\'s privacy and dignity?',
          keyLines: ['Personal care practices', 'Confidentiality', 'Room arrangements'],
          weight: 'medium'
        },
        {
          id: 'caring-3',
          category: 'Independence',
          question: 'Do staff support people to be independent and make their own choices?',
          keyLines: ['Choice records', 'Independence support', 'Decision making'],
          weight: 'medium'
        },
        {
          id: 'caring-4',
          category: 'Involvement',
          question: 'Are people and those close to them involved in planning their care?',
          keyLines: ['Care planning meetings', 'Family involvement', 'Resident meetings'],
          weight: 'high'
        }
      ]
    },
    responsive: {
      title: 'Responsive',
      subtitle: 'Do services meet people\'s needs?',
      color: '#7c3aed',
      questions: [
        {
          id: 'responsive-1',
          category: 'Person-Centered Care',
          question: 'Is care and treatment coordinated and delivered to meet people\'s needs and preferences?',
          keyLines: ['Individualized care', 'Preferences recorded', 'Flexible approach'],
          weight: 'high'
        },
        {
          id: 'responsive-2',
          category: 'Activities',
          question: 'Are there facilities and activities available for people?',
          keyLines: ['Activity programs', 'Individual interests', 'Community involvement'],
          weight: 'medium'
        },
        {
          id: 'responsive-3',
          category: 'End of Life',
          question: 'Do people receive coordinated and person-centered end of life care?',
          keyLines: ['EOL plans', 'Family support', 'Comfort measures'],
          weight: 'high'
        },
        {
          id: 'responsive-4',
          category: 'Complaints',
          question: 'Are people\'s concerns and complaints listened to and acted on?',
          keyLines: ['Complaints procedure', 'Resolution times', 'Learning outcomes'],
          weight: 'medium'
        }
      ]
    },
    wellled: {
      title: 'Well-led',
      subtitle: 'Is the service well-led?',
      color: '#ea580c',
      questions: [
        {
          id: 'wellled-1',
          category: 'Leadership',
          question: 'Is there a clear vision and credible strategy to deliver high-quality care?',
          keyLines: ['Leadership structure', 'Vision and values', 'Strategic planning'],
          weight: 'critical'
        },
        {
          id: 'wellled-2',
          category: 'Governance',
          question: 'Are there reliable systems for assessing and monitoring the quality of services?',
          keyLines: ['Quality assurance', 'Audit systems', 'Performance monitoring'],
          weight: 'high'
        },
        {
          id: 'wellled-3',
          category: 'Culture',
          question: 'Does the service promote an open and transparent culture?',
          keyLines: ['Staff feedback', 'Open culture', 'Learning environment'],
          weight: 'high'
        },
        {
          id: 'wellled-4',
          category: 'Innovation',
          question: 'Are there systems to support learning, innovation and sustainability?',
          keyLines: ['Continuous improvement', 'Best practice', 'Innovation adoption'],
          weight: 'medium'
        },
        {
          id: 'wellled-5',
          category: 'Partnership Working',
          question: 'Do leaders and staff work well with other organizations?',
          keyLines: ['External partnerships', 'Multi-agency working', 'Community links'],
          weight: 'medium'
        }
      ]
    }
  };

  // Calculate progress for each domain
  useEffect(() => {
    const newProgress = {};
    Object.keys(cqcDomains).forEach(domain => {
      const questions = cqcDomains[domain].questions;
      const answered = questions.filter(q => assessmentData[q.id]).length;
      newProgress[domain] = (answered / questions.length) * 100;
    });
    setProgress(newProgress);
  }, [assessmentData]);

  // Handle answer selection
  const handleAnswer = (questionId, answer, evidence, actionPlan) => {
    setAssessmentData(prev => ({
      ...prev,
      [questionId]: {
        answer,
        evidence: evidence || '',
        actionPlan: actionPlan || '',
        timestamp: new Date().toISOString()
      }
    }));
  };

  // Calculate overall score
  const calculateOverallScore = () => {
    let totalScore = 0;
    let totalWeight = 0;
    
    Object.values(cqcDomains).forEach(domain => {
      domain.questions.forEach(question => {
        const answer = assessmentData[question.id];
        if (answer) {
          const weight = question.weight === 'critical' ? 3 : question.weight === 'high' ? 2 : 1;
          const score = answer.answer === 'yes' ? 4 : answer.answer === 'mostly' ? 3 : answer.answer === 'partially' ? 2 : 1;
          totalScore += score * weight;
          totalWeight += weight;
        }
      });
    });
    
    return totalWeight > 0 ? Math.round((totalScore / (totalWeight * 4)) * 100) : 0;
  };

  // Get rating from score
  const getRating = (score) => {
    if (score >= 90) return { rating: 'Outstanding', color: '#059669', icon: Star };
    if (score >= 75) return { rating: 'Good', color: '#2563eb', icon: CheckCircle };
    if (score >= 60) return { rating: 'Requires Improvement', color: '#ea580c', icon: AlertCircle };
    return { rating: 'Inadequate', color: '#dc2626', icon: XCircle };
  };

  // Question Component
  const QuestionCard = ({ question, domainKey }) => {
    const answer = assessmentData[question.id];
    
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold px-2 py-1 rounded" style={{ 
                backgroundColor: cqcDomains[domainKey].color + '20', 
                color: cqcDomains[domainKey].color 
              }}>
                {question.category}
              </span>
              {question.weight === 'critical' && (
                <span className="text-xs font-semibold px-2 py-1 rounded bg-red-100 text-red-800">
                  CRITICAL
                </span>
              )}
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">{question.question}</h3>
            <div className="text-sm text-gray-600 mb-4">
              <strong>Key Lines of Enquiry:</strong>
              <ul className="list-disc list-inside mt-1">
                {question.keyLines.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Answer Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
          {[
            { value: 'yes', label: 'Yes', color: 'green' },
            { value: 'mostly', label: 'Mostly', color: 'blue' },
            { value: 'partially', label: 'Partially', color: 'yellow' },
            { value: 'no', label: 'No', color: 'red' }
          ].map(option => (
            <button
              key={option.value}
              onClick={() => handleAnswer(question.id, option.value, answer?.evidence, answer?.actionPlan)}
              className={`px-4 py-2 rounded-lg border transition-all ${
                answer?.answer === option.value
                  ? `bg-${option.color}-100 border-${option.color}-500 text-${option.color}-800`
                  : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Evidence and Action Plan */}
        {answer && (
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Evidence/Notes:
              </label>
              <textarea
                value={answer.evidence || ''}
                onChange={(e) => handleAnswer(question.id, answer.answer, e.target.value, answer.actionPlan)}
                placeholder="Describe your evidence or add notes..."
                className="w-full p-3 border border-gray-300 rounded-lg resize-none"
                rows="2"
              />
            </div>
            {(answer.answer === 'no' || answer.answer === 'partially') && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Action Plan:
                </label>
                <textarea
                  value={answer.actionPlan || ''}
                  onChange={(e) => handleAnswer(question.id, answer.answer, answer.evidence, e.target.value)}
                  placeholder="What actions will you take to improve this area?"
                  className="w-full p-3 border border-gray-300 rounded-lg resize-none"
                  rows="2"
                />
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // Results Summary Component
  const ResultsSummary = () => {
    const overallScore = calculateOverallScore();
    const rating = getRating(overallScore);
    
    const domainScores = Object.keys(cqcDomains).map(key => {
      const domain = cqcDomains[key];
      let domainScore = 0;
      let totalWeight = 0;
      
      domain.questions.forEach(question => {
        const answer = assessmentData[question.id];
        if (answer) {
          const weight = question.weight === 'critical' ? 3 : question.weight === 'high' ? 2 : 1;
          const score = answer.answer === 'yes' ? 4 : answer.answer === 'mostly' ? 3 : answer.answer === 'partially' ? 2 : 1;
          domainScore += score * weight;
          totalWeight += weight;
        }
      });
      
      return {
        name: domain.title,
        score: totalWeight > 0 ? Math.round((domainScore / (totalWeight * 4)) * 100) : 0,
        color: domain.color
      };
    });

    const criticalIssues = [];
    const improvements = [];
    
    Object.values(cqcDomains).forEach(domain => {
      domain.questions.forEach(question => {
        const answer = assessmentData[question.id];
        if (answer && answer.answer === 'no' && question.weight === 'critical') {
          criticalIssues.push({ domain: domain.title, question: question.question });
        } else if (answer && (answer.answer === 'no' || answer.answer === 'partially')) {
          improvements.push({ 
            domain: domain.title, 
            question: question.question,
            actionPlan: answer.actionPlan 
          });
        }
      });
    });

    return (
      <div className="space-y-6">
        {/* Overall Rating */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <rating.icon className="w-16 h-16 mx-auto mb-4" style={{ color: rating.color }} />
          <h2 className="text-3xl font-bold mb-2" style={{ color: rating.color }}>
            {rating.rating}
          </h2>
          <p className="text-xl text-gray-600">Overall Assessment Score: {overallScore}%</p>
          <p className="text-sm text-gray-500 mt-2">
            Based on CQC Key Lines of Enquiry
          </p>
        </div>

        {/* Domain Breakdown */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4">Domain Scores</h3>
          <div className="space-y-4">
            {domainScores.map(domain => (
              <div key={domain.name} className="flex items-center">
                <div className="w-24 text-sm font-medium">{domain.name}</div>
                <div className="flex-1 mx-4">
                  <div className="bg-gray-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full"
                      style={{ 
                        width: `${domain.score}%`, 
                        backgroundColor: domain.color 
                      }}
                    />
                  </div>
                </div>
                <div className="w-16 text-sm font-semibold text-right">
                  {domain.score}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Critical Issues */}
        {criticalIssues.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-red-800 mb-4 flex items-center">
              <XCircle className="w-6 h-6 mr-2" />
              Critical Issues Requiring Immediate Action
            </h3>
            <div className="space-y-3">
              {criticalIssues.map((issue, idx) => (
                <div key={idx} className="bg-white p-4 rounded border-l-4 border-red-500">
                  <div className="font-medium text-red-800">{issue.domain}</div>
                  <div className="text-red-700">{issue.question}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Improvement Areas */}
        {improvements.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-yellow-800 mb-4 flex items-center">
              <AlertCircle className="w-6 h-6 mr-2" />
              Areas for Improvement
            </h3>
            <div className="space-y-3">
              {improvements.slice(0, 5).map((item, idx) => (
                <div key={idx} className="bg-white p-4 rounded border-l-4 border-yellow-500">
                  <div className="font-medium text-yellow-800">{item.domain}</div>
                  <div className="text-yellow-700 text-sm mb-2">{item.question}</div>
                  {item.actionPlan && (
                    <div className="text-yellow-600 text-sm">
                      <strong>Action Plan:</strong> {item.actionPlan}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">CQC Assessment Tool</h1>
              <p className="text-gray-600">Prepare your care facility for CQC inspection</p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <Save className="w-4 h-4" />
                Save Progress
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Facility Information */}
        {!showResults && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">Facility Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Facility Name"
                value={facilityInfo.name}
                onChange={(e) => setFacilityInfo(prev => ({ ...prev, name: e.target.value }))}
                className="p-3 border border-gray-300 rounded-lg"
              />
              <select
                value={facilityInfo.type}
                onChange={(e) => setFacilityInfo(prev => ({ ...prev, type: e.target.value }))}
                className="p-3 border border-gray-300 rounded-lg"
              >
                <option>Residential Care</option>
                <option>Nursing Home</option>
                <option>Domiciliary Care</option>
                <option>Day Care</option>
              </select>
              <input
                type="number"
                placeholder="Number of Beds"
                value={facilityInfo.bedCount}
                onChange={(e) => setFacilityInfo(prev => ({ ...prev, bedCount: e.target.value }))}
                className="p-3 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        )}

        {!showResults ? (
          <>
            {/* Progress Bar */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Assessment Progress</h2>
              <div className="grid grid-cols-5 gap-4">
                {Object.entries(cqcDomains).map(([key, domain]) => (
                  <div key={key} className="text-center">
                    <div className="mb-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{ 
                            width: `${progress[key] || 0}%`, 
                            backgroundColor: domain.color 
                          }}
                        />
                      </div>
                    </div>
                    <div className="text-sm font-medium">{domain.title}</div>
                    <div className="text-xs text-gray-500">{Math.round(progress[key] || 0)}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center mb-6">
              <div className="bg-white rounded-lg shadow-md p-2">
                <div className="flex gap-2">
                  {Object.entries(cqcDomains).map(([key, domain]) => (
                    <button
                      key={key}
                      onClick={() => setCurrentDomain(key)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        currentDomain === key
                          ? 'text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      style={currentDomain === key ? { backgroundColor: domain.color } : {}}
                    >
                      {domain.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Current Domain Questions */}
            <div className="mb-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold" style={{ color: cqcDomains[currentDomain].color }}>
                  {cqcDomains[currentDomain].title}
                </h2>
                <p className="text-gray-600">{cqcDomains[currentDomain].subtitle}</p>
              </div>
              
              {cqcDomains[currentDomain].questions.map(question => (
                <QuestionCard 
                  key={question.id} 
                  question={question} 
                  domainKey={currentDomain}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center">
              <button
                onClick={() => {
                  const domains = Object.keys(cqcDomains);
                  const currentIndex = domains.indexOf(currentDomain);
                  if (currentIndex > 0) {
                    setCurrentDomain(domains[currentIndex - 1]);
                  }
                }}
                disabled={currentDomain === 'safe'}
                className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous Domain
              </button>

              <button
                onClick={() => setShowResults(true)}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <FileText className="w-4 h-4" />
                View Results
              </button>

              <button
                onClick={() => {
                  const domains = Object.keys(cqcDomains);
                  const currentIndex = domains.indexOf(currentDomain);
                  if (currentIndex < domains.length - 1) {
                    setCurrentDomain(domains[currentIndex + 1]);
                  }
                }}
                disabled={currentDomain === 'wellled'}
                className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700"
              >
                Next Domain
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Results View */}
            <div className="mb-6">
              <button
                onClick={() => setShowResults(false)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Assessment
              </button>
              
              <ResultsSummary />
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center text-gray-600">
          <p className="mb-2">CQC Assessment Tool - Professional Care Home Preparation</p>
          <p className="text-sm">Developed by Ifeanyi Nweke, Healthcare Compliance Specialist</p>
          <p className="text-sm">Contact: nwekeugoch@gmail.com | 07777376871</p>
        </div>
      </div>
    </div>
  );
};

export default CQCAssessmentApp;