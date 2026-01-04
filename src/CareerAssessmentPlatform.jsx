
import React, { useState } from 'react';

import { 
  ChevronRight, Brain, CheckCircle, Award, TrendingUp, BookOpen, 
  DollarSign, Target, Clock, Users, BarChart3, Star, Lock, 
  Unlock, AlertCircle, Trophy, Briefcase, GraduationCap, Zap,
  Search, Filter, Download, Share2, Settings, LogOut, User, Home,
  ArrowLeft, Play, Save, RefreshCw, ExternalLink
} from 'lucide-react';
import { useMemo } from 'react';

const CareerAssessmentPlatform = () => {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [userData, setUserData] = useState(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [education, setEducation] = useState('');
  const [targetCareer, setTargetCareer] = useState('');
  const [hasTargetCareer, setHasTargetCareer] = useState(false);
  
  const [assessmentData, setAssessmentData] = useState({ 
    psychometric: {}, 
    aptitude: {}, 
    interests: {} 
  });
  const [results, setResults] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [showPathway, setShowPathway] = useState(false);

  const psychometricQuestions = [
    { id: 1, text: "I enjoy meeting new people and being in social situations", trait: "extraversion", reverse: false },
    { id: 2, text: "I prefer working alone rather than in groups", trait: "extraversion", reverse: true },
    { id: 3, text: "I feel energized after social gatherings", trait: "extraversion", reverse: false },
    { id: 4, text: "I am always prepared and organized", trait: "conscientiousness", reverse: false },
    { id: 5, text: "I often leave tasks until the last minute", trait: "conscientiousness", reverse: true },
    { id: 6, text: "I pay attention to details", trait: "conscientiousness", reverse: false },
    { id: 7, text: "I am interested in abstract ideas and theories", trait: "openness", reverse: false },
    { id: 8, text: "I prefer practical solutions over creative ones", trait: "openness", reverse: true },
    { id: 9, text: "I enjoy exploring new ideas and concepts", trait: "openness", reverse: false },
    { id: 10, text: "I am sensitive to others' feelings", trait: "agreeableness", reverse: false },
    { id: 11, text: "I find it easy to criticize others", trait: "agreeableness", reverse: true },
    { id: 12, text: "I try to understand different perspectives", trait: "agreeableness", reverse: false },
    { id: 13, text: "I often feel stressed or anxious", trait: "neuroticism", reverse: false },
    { id: 14, text: "I remain calm under pressure", trait: "neuroticism", reverse: true },
    { id: 15, text: "I handle unexpected situations well", trait: "neuroticism", reverse: true }
  ];

  const aptitudeQuestions = [
    { id: 1, type: "numerical", text: "If a product costs $80 after a 20% discount, what was the original price?", options: ["$96", "$100", "$104", "$108"], correct: 1 },
    { id: 2, type: "numerical", text: "What is 15% of 240?", options: ["30", "36", "40", "45"], correct: 1 },
    { id: 3, type: "numerical", text: "A train travels 120 km in 2 hours. What is its average speed?", options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"], correct: 1 },
    { id: 4, type: "verbal", text: "Choose the word most similar to 'Innovate':", options: ["Imitate", "Create", "Destroy", "Maintain"], correct: 1 },
    { id: 5, type: "verbal", text: "Complete: Doctor is to Hospital as Teacher is to", options: ["Student", "School", "Book", "Class"], correct: 1 },
    { id: 6, type: "verbal", text: "Which word does not belong? Happy, Joyful, Elated, Angry", options: ["Happy", "Joyful", "Elated", "Angry"], correct: 3 },
    { id: 7, type: "logical", text: "If all A are B, and all B are C, then:", options: ["All A are C", "All C are A", "Some A are C", "No A are C"], correct: 0 },
    { id: 8, type: "logical", text: "What comes next? 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "48"], correct: 1 },
    { id: 9, type: "logical", text: "If John is taller than Mary, and Mary is taller than Sue, who is shortest?", options: ["John", "Mary", "Sue", "Cannot determine"], correct: 2 }
  ];

  const interestQuestions = [
    { id: 1, text: "Working with tools, machines, or fixing things", area: "realistic" },
    { id: 2, text: "Conducting experiments or analyzing data", area: "investigative" },
    { id: 3, text: "Creating art, music, or writing", area: "artistic" },
    { id: 4, text: "Helping people solve their problems", area: "social" },
    { id: 5, text: "Leading teams or managing projects", area: "enterprising" },
    { id: 6, text: "Organizing information and maintaining records", area: "conventional" },
    { id: 7, text: "Building or repairing physical objects", area: "realistic" },
    { id: 8, text: "Teaching or mentoring others", area: "social" },
    { id: 9, text: "Designing visual or creative content", area: "artistic" }
  ];

  const careerDatabase = [
    {
      name: "Software Engineer",
      category: "Technology",
      requiredTraits: { openness: 4, conscientiousness: 4, extraversion: 2 },
      aptitudeWeights: { numerical: 0.4, logical: 0.5, verbal: 0.1 },
      interests: ["investigative", "realistic"],
      skills: ["Programming", "Problem Solving", "Algorithm Design", "Data Structures", "Git", "Testing", "Debugging"],
      certifications: ["AWS Certified Developer", "Google Cloud Professional", "Microsoft Azure Fundamentals"],
      avgSalary: "$95,000 - $150,000",
      growth: "22%",
      marketDemand: "Very High",
      description: "Design, develop, and maintain software applications and systems",
      pathway: [
        { 
          month: "1-3", 
          title: "Foundation Phase", 
          items: [
            "Learn Python or JavaScript fundamentals",
            "Complete freeCodeCamp responsive web design",
            "Build 3 portfolio projects",
            "Set up GitHub profile"
          ],
          resources: ["freeCodeCamp", "Codecademy", "MDN Web Docs"],
          milestones: ["First working program", "Portfolio website live"]
        },
        { 
          month: "4-6", 
          title: "Core Skills Development", 
          items: [
            "Master Data Structures & Algorithms",
            "Practice 50+ LeetCode problems",
            "Learn Git version control",
            "Build full-stack project"
          ],
          resources: ["LeetCode", "GitHub Learning Lab", "The Odin Project"],
          milestones: ["500+ lines of code project", "First GitHub contribution"]
        },
        { 
          month: "7-9", 
          title: "Specialization", 
          items: [
            "Choose specialization (Web/Mobile/Backend)",
            "Learn relevant framework (React/React Native/Node.js)",
            "Contribute to open source",
            "Build complex application"
          ],
          resources: ["React docs", "Node.js docs", "Open Source guides"],
          milestones: ["Framework mastery", "Open source contribution accepted"]
        },
        { 
          month: "10-12", 
          title: "Career Preparation", 
          items: [
            "Get AWS or Google Cloud certification",
            "Build capstone project with CI/CD",
            "Prepare technical interview skills",
            "Apply to 50+ positions"
          ],
          resources: ["AWS Training", "Cracking the Coding Interview", "Pramp"],
          milestones: ["Certification earned", "5 technical interviews completed"]
        }
      ],
      readinessScore: 0,
      industryInsights: "Software engineering continues to be one of the fastest-growing fields with remote work opportunities globally."
    },
    {
      name: "Data Scientist",
      category: "Technology",
      requiredTraits: { openness: 5, conscientiousness: 4, extraversion: 2, agreeableness: 3 },
      aptitudeWeights: { numerical: 0.5, logical: 0.4, verbal: 0.1 },
      interests: ["investigative", "conventional"],
      skills: ["Python", "Machine Learning", "Statistics", "Data Visualization", "SQL", "Big Data", "Deep Learning"],
      certifications: ["Google Data Analytics", "IBM Data Science Professional", "TensorFlow Developer"],
      avgSalary: "$100,000 - $160,000",
      growth: "36%",
      marketDemand: "Very High",
      description: "Extract insights from data using statistical analysis and machine learning",
      pathway: [
        { 
          month: "1-3", 
          title: "Foundation Phase",
          items: [
            "Python programming basics",
            "Statistics fundamentals",
            "Kaggle micro-courses",
            "First data analysis project"
          ],
          resources: ["Kaggle Learn", "Khan Academy Statistics", "Python.org tutorials"],
          milestones: ["First Kaggle submission", "Statistical analysis completed"]
        },
        { 
          month: "4-6", 
          title: "Data Analytics",
          items: [
            "Master Pandas and NumPy",
            "Learn SQL databases",
            "Data visualization with Matplotlib/Seaborn",
            "Participate in 2 Kaggle competitions"
          ],
          resources: ["Kaggle Competitions", "Mode Analytics SQL Tutorial", "Pandas docs"],
          milestones: ["Top 50% in Kaggle competition", "SQL certification"]
        },
        { 
          month: "7-9", 
          title: "Machine Learning",
          items: [
            "ML algorithms (supervised/unsupervised)",
            "Complete Google ML Crash Course",
            "Feature engineering techniques",
            "Build 3 ML projects"
          ],
          resources: ["Google ML Crash Course", "Scikit-learn docs", "Fast.ai"],
          milestones: ["ML model in production", "Kaggle bronze medal"]
        },
        { 
          month: "10-12", 
          title: "Advanced & Specialization",
          items: [
            "Deep learning with TensorFlow/PyTorch",
            "Google Data Analytics Certification",
            "Portfolio with 5+ projects",
            "Interview preparation"
          ],
          resources: ["TensorFlow.org", "PyTorch tutorials", "Springboard"],
          milestones: ["Professional certification", "Job-ready portfolio"]
        }
      ],
      readinessScore: 0,
      industryInsights: "Data science roles are expanding into healthcare, finance, and sustainability sectors."
    },
    {
      name: "UX/UI Designer",
      category: "Design",
      requiredTraits: { openness: 5, conscientiousness: 4, extraversion: 3, agreeableness: 4 },
      aptitudeWeights: { numerical: 0.2, logical: 0.3, verbal: 0.5 },
      interests: ["artistic", "investigative", "social"],
      skills: ["Design Thinking", "Figma", "User Research", "Prototyping", "Wireframing", "Accessibility", "Visual Design"],
      certifications: ["Google UX Design Certificate", "Nielsen Norman Group UX Certification", "Interaction Design Foundation"],
      avgSalary: "$75,000 - $130,000",
      growth: "16%",
      marketDemand: "High",
      description: "Create intuitive and engaging user experiences for digital products",
      pathway: [
        { 
          month: "1-3", 
          title: "Design Basics",
          items: [
            "Complete Google UX Design Course",
            "Learn Figma fundamentals",
            "Study design principles",
            "Create first app design"
          ],
          resources: ["Google UX Design Certificate", "Figma tutorials", "Laws of UX"],
          milestones: ["First complete app design", "Figma proficiency"]
        },
        { 
          month: "4-6", 
          title: "Practical Application",
          items: [
            "Design 3 complete applications",
            "Conduct user research interviews",
            "Create wireframes and prototypes",
            "Learn accessibility standards"
          ],
          resources: ["Nielsen Norman Group", "A11Y Project", "UX Design Institute"],
          milestones: ["User research completed", "Accessible design created"]
        },
        { 
          month: "7-9", 
          title: "Portfolio Development",
          items: [
            "Write detailed case studies",
            "Advanced prototyping techniques",
            "Learn design systems",
            "Collaborate on real projects"
          ],
          resources: ["Behance", "Dribbble", "Design System resources"],
          milestones: ["3 case studies published", "Design system created"]
        },
        { 
          month: "10-12", 
          title: "Professional Readiness",
          items: [
            "Build portfolio website",
            "Network in design community",
            "Apply for internships/junior roles",
            "Prepare design challenge interviews"
          ],
          resources: ["Portfolio templates", "UX Design Community", "Design challenge prep"],
          milestones: ["Portfolio live", "5 interviews completed"]
        }
      ],
      readinessScore: 0,
      industryInsights: "UX design is critical for all digital products, with growing demand in AI/ML interfaces."
    },
    {
      name: "Digital Marketing Manager",
      category: "Business",
      requiredTraits: { extraversion: 4, openness: 4, conscientiousness: 3, agreeableness: 4 },
      aptitudeWeights: { numerical: 0.3, logical: 0.2, verbal: 0.5 },
      interests: ["enterprising", "artistic", "social"],
      skills: ["Digital Marketing", "SEO", "Content Strategy", "Analytics", "Social Media", "Email Marketing", "PPC"],
      certifications: ["Google Ads Certification", "HubSpot Content Marketing", "Facebook Blueprint", "Google Analytics"],
      avgSalary: "$65,000 - $120,000",
      growth: "10%",
      marketDemand: "High",
      description: "Plan and execute digital marketing campaigns across multiple channels",
      pathway: [
        { 
          month: "1-3", 
          title: "Digital Marketing Fundamentals",
          items: [
            "Google Digital Marketing Course",
            "SEO basics and keyword research",
            "Content marketing fundamentals",
            "Create first campaign"
          ],
          resources: ["Google Skillshop", "Moz SEO Guide", "HubSpot Academy"],
          milestones: ["First campaign launched", "SEO basics mastered"]
        },
        { 
          month: "4-6", 
          title: "Campaign Management",
          items: [
            "Google Ads certification",
            "Run practice ad campaigns",
            "Social media marketing",
            "Email marketing automation"
          ],
          resources: ["Google Ads Training", "Facebook Blueprint", "Mailchimp Academy"],
          milestones: ["Google Ads certified", "Campaign ROI positive"]
        },
        { 
          month: "7-9", 
          title: "Analytics & Optimization",
          items: [
            "Google Analytics certification",
            "A/B testing strategies",
            "Marketing automation tools",
            "Conversion rate optimization"
          ],
          resources: ["Google Analytics Academy", "Optimizely resources", "ConversionXL"],
          milestones: ["Analytics certified", "Campaign optimized 20%+"]
        },
        { 
          month: "10-12", 
          title: "Strategic Marketing",
          items: [
            "HubSpot Inbound certification",
            "Build complete marketing portfolio",
            "Strategic planning skills",
            "Job applications"
          ],
          resources: ["HubSpot Academy", "Marketing portfolio templates"],
          milestones: ["Multiple certifications", "Portfolio complete"]
        }
      ],
      readinessScore: 0,
      industryInsights: "Digital marketing evolves rapidly with AI tools transforming content creation and targeting."
    },
    {
      name: "Product Manager",
      category: "Technology",
      requiredTraits: { extraversion: 4, conscientiousness: 4, openness: 4, agreeableness: 4 },
      aptitudeWeights: { numerical: 0.3, logical: 0.4, verbal: 0.3 },
      interests: ["enterprising", "investigative", "social"],
      skills: ["Product Strategy", "User Research", "Agile/Scrum", "Data Analysis", "Roadmapping", "Stakeholder Management", "Technical Knowledge"],
      certifications: ["Certified Scrum Product Owner", "Product Management Certificate", "Google Project Management"],
      avgSalary: "$90,000 - $160,000",
      growth: "14%",
      marketDemand: "Very High",
      description: "Define product vision and strategy, working with engineering and design teams",
      pathway: [
        { 
          month: "1-3", 
          title: "PM Fundamentals",
          items: [
            "Product management basics",
            "User research methods",
            "Market analysis techniques",
            "First product concept"
          ],
          resources: ["Coursera PM courses", "Product School", "Pragmatic Institute"],
          milestones: ["PM framework understood", "Product concept created"]
        },
        { 
          month: "4-6", 
          title: "Agile & Execution",
          items: [
            "Scrum and Agile methodologies",
            "Product roadmapping",
            "Writing user stories",
            "Data-driven decision making"
          ],
          resources: ["Scrum.org", "Atlassian Agile Guide", "SQL for PMs"],
          milestones: ["Scrum certified", "Roadmap created"]
        },
        { 
          month: "7-9", 
          title: "Strategy & Leadership",
          items: [
            "Product strategy frameworks",
            "Stakeholder management",
            "Technical fundamentals",
            "Case study practice"
          ],
          resources: ["Reforge", "Lenny's Newsletter", "Product Coalition"],
          milestones: ["Strategy framework mastered", "Case studies completed"]
        },
        { 
          month: "10-12", 
          title: "Career Launch",
          items: [
            "Build PM portfolio",
            "Network with PMs",
            "PM interview preparation",
            "Apply to APM programs"
          ],
          resources: ["Exponent", "Product Management Exercises", "PM interview prep"],
          milestones: ["Portfolio complete", "PM interviews scheduled"]
        }
      ],
      readinessScore: 0,
      industryInsights: "Product management is growing rapidly, especially in tech companies building AI and SaaS products."
    }
  ];

  const calculatePersonalityScores = (responses) => {
    const traits = { extraversion: 0, conscientiousness: 0, openness: 0, agreeableness: 0, neuroticism: 0 };
    const counts = { extraversion: 0, conscientiousness: 0, openness: 0, agreeableness: 0, neuroticism: 0 };
    
    Object.entries(responses).forEach(([qId, value]) => {
      const question = psychometricQuestions.find(q => q.id === parseInt(qId));
      if (question) {
        const score = question.reverse ? 6 - value : value;
        traits[question.trait] += score;
        counts[question.trait]++;
      }
    });

    Object.keys(traits).forEach(trait => {
      traits[trait] = counts[trait] > 0 ? traits[trait] / counts[trait] : 0;
    });

    return traits;
  };

  const calculateAptitudeScores = (responses) => {
    const scores = { numerical: 0, verbal: 0, logical: 0 };
    const counts = { numerical: 0, verbal: 0, logical: 0 };

    Object.entries(responses).forEach(([qId, answer]) => {
      const question = aptitudeQuestions.find(q => q.id === parseInt(qId));
      if (question && answer === question.correct) {
        scores[question.type]++;
      }
      if (question) {
        counts[question.type]++;
      }
    });

    Object.keys(scores).forEach(type => {
      scores[type] = counts[type] > 0 ? (scores[type] / counts[type]) * 100 : 0;
    });

    return scores;
  };

  const calculateInterestScores = (responses) => {
    const interests = { realistic: 0, investigative: 0, artistic: 0, social: 0, enterprising: 0, conventional: 0 };
    const counts = { realistic: 0, investigative: 0, artistic: 0, social: 0, enterprising: 0, conventional: 0 };

    Object.entries(responses).forEach(([qId, value]) => {
      const question = interestQuestions.find(q => q.id === parseInt(qId));
      if (question) {
        interests[question.area] += value;
        counts[question.area]++;
      }
    });

    Object.keys(interests).forEach(area => {
      interests[area] = counts[area] > 0 ? interests[area] / counts[area] : 0;
    });

    return interests;
  };

  const matchCareers = () => {
    const personality = calculatePersonalityScores(assessmentData.psychometric);
    const aptitude = calculateAptitudeScores(assessmentData.aptitude);
    const interests = calculateInterestScores(assessmentData.interests);

    const careerMatches = careerDatabase.map(career => {
      let score = 0;
      
      let personalityScore = 0;
      let traitCount = 0;
      Object.entries(career.requiredTraits).forEach(([trait, required]) => {
        const diff = Math.abs(personality[trait] - required);
        personalityScore += Math.max(0, 5 - diff);
        traitCount++;
      });
      personalityScore = traitCount > 0 ? (personalityScore / (traitCount * 5)) * 100 : 0;
      score += personalityScore * 0.4;

      let aptitudeScore = 0;
      Object.entries(career.aptitudeWeights).forEach(([type, weight]) => {
        aptitudeScore += aptitude[type] * weight;
      });
      score += aptitudeScore * 0.35;

      let interestScore = 0;
      career.interests.forEach(int => {
        interestScore += interests[int] || 0;
      });
      interestScore = career.interests.length > 0 ? (interestScore / career.interests.length) * 20 : 0;
      score += interestScore * 0.25;

      return { ...career, matchScore: Math.round(score), readinessScore: Math.round(score * 0.8) };
    });

    careerMatches.sort((a, b) => b.matchScore - a.matchScore);
    setResults(careerMatches);
    setCurrentStep('results');
  };

 const WelcomeScreen = ({ setCurrentStep, setUserData }) => {
  const [localName, setLocalName] = React.useState('');
  const [localEmail, setLocalEmail] = React.useState('');
  const [localAge, setLocalAge] = React.useState('');
  const [localEducation, setLocalEducation] = React.useState('');
  const [localHasTarget, setLocalHasTarget] = React.useState(false);
  const [localTargetCareer, setLocalTargetCareer] = React.useState('');
  const [hasCertifications, setHasCertifications] = React.useState(false);
  const [certifications, setCertifications] = React.useState([]);
  const [customCert, setCustomCert] = React.useState('');


  return (
    <div
      className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 py-8"
      style={{ minHeight: '100vh' }}
    >
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12">

        {/* ================= LOGO + INTRO ================= */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg mb-4">
            <Brain className="w-12 h-12 text-white" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
            AI Career Assessment Platform
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover your ideal career path through psychometric assessment,
            aptitude testing, and personalized guidance
          </p>
        </div>

        {/* ================= FEATURE CARDS ================= */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
            <Brain className="w-10 h-10 text-blue-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Psychometric Analysis</h3>
            <p className="text-sm text-gray-600">
              Understand your personality traits and work preferences
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
            <Target className="w-10 h-10 text-purple-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Aptitude Testing</h3>
            <p className="text-sm text-gray-600">
              Measure numerical, verbal, and logical abilities
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-xl">
            <TrendingUp className="w-10 h-10 text-indigo-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Career Pathways</h3>
            <p className="text-sm text-gray-600">
              Personalized roadmaps with skills and certifications
            </p>
          </div>
        </div>

        {/* ================= USER INFORMATION ================= */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Your Information
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email Address"
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={localEmail}
              onChange={(e) => setLocalEmail(e.target.value)}
            />

            {/* ✅ BUG-PROOF AGE INPUT */}
            <input
              type="text"
              inputMode="numeric"
              placeholder="Age"
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={localAge}
              onChange={(e) => {
                if (/^\d*$/.test(e.target.value)) {
                  setLocalAge(e.target.value);
                }
              }}
            />

            <select
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={localEducation}
              onChange={(e) => setLocalEducation(e.target.value)}
            >
              <option value="">Select Education Level</option>
              <option value="high-school">High School (10–12)</option>
              <option value="college">College Student</option>
              <option value="graduate">Fresh Graduate</option>
              <option value="professional">Working Professional</option>
            </select>
          </div>

          {/* ================= TARGET CAREER ================= */}
          <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
            <label className="flex items-center gap-2 mb-3 cursor-pointer">
              <input
                type="checkbox"
                checked={localHasTarget}
                onChange={(e) => setLocalHasTarget(e.target.checked)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="font-medium">
                I already have a target career in mind
              </span>
            </label>

            {localHasTarget && (
              <input
                type="text"
                placeholder="Enter target career (e.g. Software Engineer)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={localTargetCareer}
                onChange={(e) => setLocalTargetCareer(e.target.value)}
              />
            )}
          </div>
        </div>
        {/* ================= EXISTING CERTIFICATIONS ================= */}
<div className="bg-gray-50 rounded-xl p-6 mb-8">
  <h3 className="font-semibold mb-4 flex items-center gap-2">
    <Award className="w-5 h-5" />
    Existing Certifications
  </h3>

  <div className="space-y-3">
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="radio"
        name="certifications"
        checked={hasCertifications === false}
        onChange={() => {
          setHasCertifications(false);
          setCertifications([]);
          setCustomCert('');
        }}
      />
      <span>I do not have any certifications yet</span>
    </label>

    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="radio"
        name="certifications"
        checked={hasCertifications === true}
        onChange={() => setHasCertifications(true)}
      />
      <span>I already have certifications</span>
    </label>
  </div>

  {hasCertifications && (
    <div className="mt-4 space-y-4">
      {/* Common certifications */}
      <div className="flex flex-wrap gap-2">
        {[
          'AWS',
          'Google Cloud',
          'Microsoft Azure',
          'Cisco',
          'CompTIA',
          'Coursera',
          'Udemy',
          'NPTEL'
        ].map((cert) => (
          <button
            key={cert}
            type="button"
            onClick={() =>
              setCertifications((prev) =>
                prev.includes(cert)
                  ? prev.filter((c) => c !== cert)
                  : [...prev, cert]
              )
            }
            className={`px-3 py-1 rounded-full text-sm border transition-all ${
              certifications.includes(cert)
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white border-gray-300 text-gray-700'
            }`}
          >
            {cert}
          </button>
        ))}
      </div>
      {/* ================= SELECTED CERTIFICATIONS ================= */}
{certifications.length > 0 && (
  <div>
    <p className="text-sm font-medium text-gray-700 mb-2">
      Your Certifications
    </p>
    <div className="flex flex-wrap gap-2">
      {certifications.map((cert, index) => (
        <div
          key={index}
          className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
        >
          <span>{cert}</span>
          <button
            type="button"
            onClick={() =>
              setCertifications((prev) =>
                prev.filter((_, i) => i !== index)
              )
            }
            className="text-blue-600 hover:text-blue-800 font-bold"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  </div>
)}


      {/* Custom certification input */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add custom certification (e.g. CCNA, CEH)"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
          value={customCert}
          onChange={(e) => setCustomCert(e.target.value)}
        />
        <button
          type="button"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
         onClick={() => {
  if (customCert.trim() && !certifications.includes(customCert.trim())) {
    setCertifications((prev) => [...prev, customCert.trim()]);
    setCustomCert('');
  }
}}

        >
          Add
        </button>
      </div>
    </div>
  )}
</div>


        {/* ================= START BUTTON ================= */}
        <button
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
          onClick={() => {
            if (
              !localName ||
              !localEmail ||
              !localAge ||
              !localEducation
            ) {
              alert('Please fill in all required fields');
              return;
            }

            setUserData({
             name: localName,
             email: localEmail,
             age: localAge,
             education: localEducation,
             hasTargetCareer: localHasTarget,
             targetCareer: localTargetCareer,
             hasCertifications,
             certifications
});


            setCurrentStep('psychometric');
          }}
        >
          Start Assessment
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

  

  const PsychometricAssessment = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold text-gray-800">Psychometric Assessment</h2>
              <span className="text-sm text-gray-500">Question {currentQuestion + 1} of {psychometricQuestions.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / psychometricQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <p className="text-lg mb-6">{psychometricQuestions[currentQuestion].text}</p>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  onClick={() => {
                    setAssessmentData({
                      ...assessmentData,
                      psychometric: { ...assessmentData.psychometric, [psychometricQuestions[currentQuestion].id]: value }
                    });
                    if (currentQuestion < psychometricQuestions.length - 1) {
                      setCurrentQuestion(currentQuestion + 1);
                    } else {
                      setCurrentQuestion(0);
                      setCurrentStep('aptitude');
                    }
                  }}
                  className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-semibold">
                      {value}
                    </div>
                    <span>{['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'][value - 1]}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {currentQuestion > 0 && (
            <button
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
              className="text-blue-600 hover:text-blue-700 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous Question
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const AptitudeAssessment = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold text-gray-800">Aptitude Assessment</h2>
              <span className="text-sm text-gray-500">Question {currentQuestion + 1} of {aptitudeQuestions.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / aptitudeQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              {aptitudeQuestions[currentQuestion].type.charAt(0).toUpperCase() + aptitudeQuestions[currentQuestion].type.slice(1)}
            </div>
            <p className="text-lg mb-6">{aptitudeQuestions[currentQuestion].text}</p>
            <div className="space-y-3">
              {aptitudeQuestions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setAssessmentData({
                      ...assessmentData,
                      aptitude: { ...assessmentData.aptitude, [aptitudeQuestions[currentQuestion].id]: idx }
                    });
                    if (currentQuestion < aptitudeQuestions.length - 1) {
                      setCurrentQuestion(currentQuestion + 1);
                    } else {
                      setCurrentQuestion(0);
                      setCurrentStep('interests');
                    }
                  }}
                  className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {currentQuestion > 0 && (
            <button
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
              className="text-blue-600 hover:text-blue-700 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous Question
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const InterestsAssessment = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold text-gray-800">Interest Assessment</h2>
              <span className="text-sm text-gray-500">Question {currentQuestion + 1} of {interestQuestions.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / interestQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <p className="text-lg mb-4">How interested are you in:</p>
            <p className="text-xl font-semibold mb-6">{interestQuestions[currentQuestion].text}</p>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  onClick={() => {
                    setAssessmentData({
                      ...assessmentData,
                      interests: { ...assessmentData.interests, [interestQuestions[currentQuestion].id]: value }
                    });
                    if (currentQuestion < interestQuestions.length - 1) {
                      setCurrentQuestion(currentQuestion + 1);
                    } else {
                      matchCareers();
                    }
                  }}
                  className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-semibold">
                      {value}
                    </div>
                    <span>{['Not Interested', 'Slightly Interested', 'Moderately Interested', 'Very Interested', 'Extremely Interested'][value - 1]}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {currentQuestion > 0 && (
            <button
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
              className="text-purple-600 hover:text-purple-700 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous Question
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const ResultsScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h2 className="text-3xl font-bold mb-2">Your Career Matches</h2>
          <p className="text-gray-600 mb-6">Based on your psychometric profile, aptitude scores, and interests</p>
          
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">{results[0].matchScore}%</div>
              <div className="text-sm text-gray-600">Top Match Score</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl">
              <div className="text-2xl font-bold text-green-600">{results.length}</div>
              <div className="text-sm text-gray-600">Careers Analyzed</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
              <div className="text-2xl font-bold text-purple-600">{results.filter(r => r.matchScore > 70).length}</div>
              <div className="text-sm text-gray-600">Strong Matches</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {results.map((career, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold">{career.name}</h3>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">{career.category}</span>
                    {idx === 0 && <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full text-sm font-semibold">Top Match</span>}
                  </div>
                  <p className="text-gray-600 mb-3">{career.description}</p>
                  
                  <div className="grid md:grid-cols-2 gap-3 mb-3">
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span className="font-semibold">Salary:</span> {career.avgSalary}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      <span className="font-semibold">Growth:</span> {career.growth} projected
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-purple-600" />
                      <span className="font-semibold">Demand:</span> {career.marketDemand}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Award className="w-4 h-4 text-orange-600" />
                      <span className="font-semibold">Readiness:</span> {career.readinessScore}%
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="text-sm font-semibold mb-2">Key Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {career.skills.slice(0, 5).map((skill, i) => (
                        <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                      {career.skills.length > 5 && (
                        <span className="px-2 py-1 bg-gray-50 text-gray-600 rounded text-xs">
                          +{career.skills.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="ml-4">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-2xl font-bold">{career.matchScore}</div>
                      <div className="text-xs">Match</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSelectedCareer(career);
                    setShowPathway(true);
                  }}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Target className="w-5 h-5" />
                  View Career Pathway
                </button>
                <button className="px-6 py-3 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => {
              setCurrentStep('welcome');
              setAssessmentData({ psychometric: {}, aptitude: {}, interests: {} });
              setResults(null);
              setCurrentQuestion(0);
            }}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
          >
            Start New Assessment
          </button>
        </div>
      </div>
    </div>
  );

  const CareerPathwayView = () => {
    if (!selectedCareer) return null;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 py-8">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => setShowPathway(false)}
            className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Results
          </button>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">{selectedCareer.name}</h2>
                <p className="text-gray-600 mb-4">{selectedCareer.description}</p>
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full">
                  12-Month Career Pathway
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-blue-600 mb-1">{selectedCareer.readinessScore}%</div>
                <div className="text-sm text-gray-600">Current Readiness</div>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-xl">
                <BookOpen className="w-8 h-8 text-blue-600 mb-2" />
                <div className="font-semibold">Skills Required</div>
                <div className="text-2xl font-bold text-blue-600">{selectedCareer.skills.length}</div>
              </div>
              <div className="bg-green-50 p-4 rounded-xl">
                <Award className="w-8 h-8 text-green-600 mb-2" />
                <div className="font-semibold">Certifications</div>
                <div className="text-2xl font-bold text-green-600">{selectedCareer.certifications.length}</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-xl">
                <TrendingUp className="w-8 h-8 text-purple-600 mb-2" />
                <div className="font-semibold">Market Growth</div>
                <div className="text-2xl font-bold text-purple-600">{selectedCareer.growth}</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl">
                <DollarSign className="w-8 h-8 text-orange-600 mb-2" />
                <div className="font-semibold">Avg Salary</div>
                <div className="text-lg font-bold text-orange-600">{selectedCareer.avgSalary.split(' - ')[0]}</div>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-semibold text-blue-900 mb-1">Industry Insights</div>
                  <p className="text-sm text-blue-800">{selectedCareer.industryInsights}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {selectedCareer.pathway.map((phase, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold">{phase.title}</h3>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                        Months {phase.month}
                      </span>
                    </div>
                  </div>
                  <Clock className="w-6 h-6 text-gray-400" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Target className="w-4 h-4 text-blue-600" />
                      Learning Objectives
                    </h4>
                    <ul className="space-y-2">
                      {phase.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-purple-600" />
                      Recommended Resources
                    </h4>
                    <div className="space-y-2 mb-4">
                      {phase.resources.map((resource, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm p-2 bg-purple-50 rounded">
                          <ExternalLink className="w-3 h-3 text-purple-600" />
                          <span>{resource}</span>
                        </div>
                      ))}
                    </div>

                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-orange-600" />
                      Milestones
                    </h4>
                    <div className="space-y-2">
                      {phase.milestones.map((milestone, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm p-2 bg-orange-50 rounded">
                          <Star className="w-3 h-3 text-orange-600" />
                          <span>{milestone}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Track your progress</span>
                    <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all text-sm font-semibold">
                      Mark as Complete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h3>
            <p className="mb-6 opacity-90">Follow this personalized pathway to achieve your career goals. Track your progress and stay motivated!</p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download Pathway PDF
              </button>
              <button className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-400 transition-all flex items-center gap-2">
                <Save className="w-5 h-5" />
                Save to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {currentStep === 'welcome' && (
  <WelcomeScreen
    setCurrentStep={setCurrentStep}
    setUserData={setUserData}
  />
)}


      {currentStep === 'psychometric' && <PsychometricAssessment />}
      {currentStep === 'aptitude' && <AptitudeAssessment />}
      {currentStep === 'interests' && <InterestsAssessment />}
      {currentStep === 'results' && !showPathway && <ResultsScreen />}
      {showPathway && <CareerPathwayView />}
    </div>
  );
};

export default CareerAssessmentPlatform;