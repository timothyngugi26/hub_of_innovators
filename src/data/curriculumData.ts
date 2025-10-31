export interface CurriculumPhase {
  id: string;
  title: string;
  description: string;
  duration: string;
  color: string;
  icon: string;
  weeks: CurriculumWeek[];
}

export interface CurriculumWeek {
  week: number;
  title: string;
  focus: string;
  topics: string[];
  projects: string[];
  technologies: string[];
  mindsetActivity: string;
}

export const curriculumData: CurriculumPhase[] = [
  {
    id: 'phase1',
    title: 'PHASE 1: CREATOR MINDSET LAUNCH',
    description: 'Transform from consumer to creator mentality through hands-on projects',
    duration: 'Weeks 1-5',
    color: '#2563eb',
    icon: '🧠',
    weeks: [
      {
        week: 1,
        title: 'The Creator Mindset',
        focus: 'Identity Transformation',
        topics: [
          'From Consumer to Creator',
          'Problem Identification',
          'Tech Connection Mapping',
          'Young Innovator Spotlights'
        ],
        projects: [
          'Problem-Solution Journal',
          'Creator Identity Badge',
          'Tech Impact Presentation'
        ],
        technologies: ['MIT App Inventor', 'Scratch', 'Roblox Studio', 'Canva'],
        mindsetActivity: 'Design and create your Creator Identity badge'
      },
      {
        week: 2,
        title: 'First Tools & Programming Basics',
        focus: 'Variables & Memory Concepts',
        topics: [
          'Variables as Memory Containers',
          'Data Storage Concepts',
          'Basic Programming Logic',
          'ML Data Fundamentals'
        ],
        projects: [
          'Personal Memory Game',
          'Data Storage Simulator',
          'Creator Badge Completion'
        ],
        technologies: ['Python', 'Scratch', 'MIT App Inventor'],
        mindsetActivity: 'Complete and present your Creator Identity'
      },
      {
        week: 3,
        title: 'Building Blocks & Functions',
        focus: 'Action Spells & Problem Solving',
        topics: [
          'Functions as Powerful Actions',
          'Code Reusability',
          'Problem Decomposition',
          'ML Data Pipelines'
        ],
        projects: [
          'Magic Spell Functions',
          'Problem-Solver Toolkit',
          'Automated Helper Script'
        ],
        technologies: ['Python', 'MIT App Inventor', 'Blockly'],
        mindsetActivity: 'Create functions that solve real problems'
      },
      {
        week: 4,
        title: 'Smart Decisions & Logic',
        focus: 'Conditional Thinking',
        topics: [
          'If/Else Statements',
          'Conditional Logic',
          'Decision Trees',
          'Rule-Based AI Models'
        ],
        projects: [
          'Choose-Your-Adventure Game',
          'Smart Decision Maker',
          'Personalized Quiz App'
        ],
        technologies: ['Python', 'Scratch', 'MIT App Inventor'],
        mindsetActivity: 'Build interactive stories with meaningful choices'
      },
      {
        week: 5,
        title: 'Data Organization',
        focus: 'Collections & Management',
        topics: [
          'Lists and Arrays',
          'Data Organization',
          'Collection Management',
          'Dataset Structures'
        ],
        projects: [
          'Playlist Organizer',
          'Game Inventory System',
          'Personal Data Manager'
        ],
        technologies: ['Python', 'Google Sheets', 'SQL Basics'],
        mindsetActivity: 'Create and manage personal collections'
      }
    ]
  },
  {
    id: 'phase2',
    title: 'PHASE 2: AI DETECTIVE',
    description: 'Build intelligent tools that learn, predict, and solve problems',
    duration: 'Weeks 6-9',
    color: '#7c3aed',
    icon: '🔍',
    weeks: [
      {
        week: 6,
        title: 'Your First AI Model',
        focus: 'Intelligent Creation',
        topics: [
          'Introduction to Machine Learning',
          'Teachable Machine Basics',
          'Model Training Concepts',
          'AI Ethics & Responsibility'
        ],
        projects: [
          'Rock-Paper-Scissors Classifier',
          'Music Genre Predictor',
          'Image Recognition App'
        ],
        technologies: ['Google Teachable Machine', 'Python', 'Camera API'],
        mindsetActivity: 'Experience the "wow" of creating intelligence'
      },
      {
        week: 7,
        title: 'Quality Assurance',
        focus: 'Model Validation',
        topics: [
          'Training vs Test Sets',
          'Accuracy Metrics',
          'Model Validation',
          'Edge Case Testing'
        ],
        projects: [
          'Model Testing Suite',
          'Accuracy Dashboard',
          'Validation Report'
        ],
        technologies: ['Test Datasets', 'Accuracy Metrics', 'Validation Tools'],
        mindsetActivity: 'Test models like a crime scene investigator'
      },
      {
        week: 8,
        title: 'Debugging Intelligence',
        focus: 'Problem Solving',
        topics: [
          'Underfitting & Overfitting',
          'Model Optimization',
          'Error Analysis',
          'The Goldilocks Principle'
        ],
        projects: [
          'Model Debugging Challenge',
          'Performance Optimizer',
          'Error Analysis Report'
        ],
        technologies: ['Model Adjustment Tools', 'Error Analysis', 'scikit-learn'],
        mindsetActivity: 'Deliberately break and fix AI models'
      },
      {
        week: 9,
        title: 'Collaborative Intelligence',
        focus: 'Teamwork & Ensemble Learning',
        topics: [
          'Random Forests',
          'Ensemble Learning',
          'Collective Decision-Making',
          'Collaborative Problem Solving'
        ],
        projects: [
          'Classroom Voting System',
          'Ensemble Predictor',
          'Collaborative AI Project'
        ],
        technologies: ['Group Activities', 'Voting Systems', 'Collaborative Tools'],
        mindsetActivity: 'Human Random Forest simulation'
      }
    ]
  },
  {
    id: 'phase3',
    title: 'PHASE 3: CREATOR SHOWCASE',
    description: 'Bring your creator identity to life with capstone projects',
    duration: 'Weeks 10-12',
    color: '#06d6a0',
    icon: '🚀',
    weeks: [
      {
        week: 10,
        title: 'Project Launch',
        focus: 'Problem Definition & Scoping',
        topics: [
          'Problem Identification',
          'Project Scoping',
          'Requirement Gathering',
          'Data Collection Planning'
        ],
        projects: [
          'Project Proposal',
          'Problem Statement',
          'Solution Blueprint'
        ],
        technologies: ['Pitch Templates', 'Project Planning', 'Research Tools'],
        mindsetActivity: 'Pitch your project idea and get feedback'
      },
      {
        week: 11,
        title: 'Build & Test',
        focus: 'Implementation & Iteration',
        topics: [
          'Model Implementation',
          'Building-Validating-Debugging Cycle',
          'Iterative Development',
          'Quality Assurance'
        ],
        projects: [
          'Working Prototype',
          'Testing Suite',
          'Iteration Log'
        ],
        technologies: ['Jupyter Notebooks', 'scikit-learn', 'Debugging Tools'],
        mindsetActivity: 'Document your build process and challenges'
      },
      {
        week: 12,
        title: 'Showcase & Demo',
        focus: 'Presentation & Communication',
        topics: [
          'Final Presentations',
          'Project Demonstration',
          'Communication Skills',
          'Portfolio Building'
        ],
        projects: [
          'Final Project Demo',
          'Project Portfolio',
          'Presentation Deck'
        ],
        technologies: ['Presentation Tools', 'Portfolio Templates', 'Demo Preparation'],
        mindsetActivity: 'Showcase your transformation from consumer to creator'
      }
    ]
  }
];
