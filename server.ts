import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import {
  UserProgress,
  StudentModel,
  ChatMessage,
  QuestionAttempt,
  PracticeQuestion,
  ParentDashboardData,
  TeacherDashboardData,
  TeachingMode,
  RealLifeCategory,
  QuestionDifficulty,
  QuestionType,
  Achievement,
  DailyMission
} from './src/types';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn('WARNING: GEMINI_API_KEY environment variable is missing.');
}

const ai = new GoogleGenAI({
  apiKey: apiKey || 'MOCK_KEY_IF_MISSING',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// ==========================================
// IN-MEMORY DATABASE & DATA SEEDING
// ==========================================

let userProgress: UserProgress = {
  userId: 'user-123',
  name: 'Alex Mercer',
  role: 'student',
  email: 'eakkasit@gmail.com',
  level: 3,
  xp: 1450,
  streak: 5,
  lastActive: new Date().toISOString(),
  dailyGoalMinutes: 30,
  todayMinutes: 18,
  achievements: [
    { id: 'ach-1', name: 'Socratic Thinker', description: 'Solve 3 questions using guided hints instead of skipping.', icon: 'BrainCircuit', unlocked: true, unlockedAt: new Date().toISOString(), currentValue: 3, targetValue: 3, xpReward: 200 },
    { id: 'ach-2', name: 'Curriculum Conqueror', description: 'Complete all lessons in a single Grade level.', icon: 'Award', unlocked: false, currentValue: 1, targetValue: 2, xpReward: 500 },
    { id: 'ach-3', name: 'Daily Devotee', description: 'Reach a 7-day learning streak.', icon: 'Zap', unlocked: false, currentValue: 5, targetValue: 7, xpReward: 300 },
    { id: 'ach-4', name: 'Mastery Titan', description: 'Earn a Mastery Score of over 85 in any Grade 10 topic.', icon: 'Flame', unlocked: false, currentValue: 0, targetValue: 1, xpReward: 400 }
  ],
  dailyMissions: [
    { id: 'mis-1', description: 'Ask the AI Tutor 3 Socratic questions', completed: false, progress: 1, target: 3, xpReward: 50 },
    { id: 'mis-2', description: 'Solve 2 Medium or Hard practice problems', completed: false, progress: 0, target: 2, xpReward: 75 },
    { id: 'mis-3', description: 'Achieve a 15-minute learning session today', completed: true, progress: 18, target: 15, xpReward: 40 }
  ]
};

let studentModel: StudentModel = {
  understandingScore: 74,
  confidenceScore: 68,
  masteryScore: 62,
  learningSpeed: 3,
  hintCount: 4,
  retentionProbability: 82,
  weakTopics: ['Quadratic Formula roots', 'Parabola stretching'],
  strongTopics: ['Slope-Intercept Form', 'Pythagorean Theorem basics'],
  commonMistakes: ['Sign errors in b² - 4ac', 'Confusing rise and run orientation'],
  lastReviewDate: new Date().toISOString()
};

let chatHistory: ChatMessage[] = [
  {
    id: 'msg-1',
    role: 'model',
    text: 'Hello Alex! I am your MathMentor AI. Today we can explore Linear Equations or dive into Quadratic Curves. How would you like to start? Tell me if you want to explore sports, gaming, engineering, or finance applications!',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    mode: 'socratic'
  }
];

let attempts: QuestionAttempt[] = [];

// ==========================================
// UTILITY FUNCTIONS FOR GAMIFICATION
// ==========================================

function addXP(amount: number) {
  userProgress.xp += amount;
  // Level up threshold: 1000 XP per level
  const newLevel = Math.floor(userProgress.xp / 1000) + 1;
  if (newLevel > userProgress.level) {
    userProgress.level = newLevel;
  }
}

function updateDailyMission(id: string, progressAdd: number) {
  const mission = userProgress.dailyMissions.find(m => m.id === id);
  if (mission && !mission.completed) {
    mission.progress += progressAdd;
    if (mission.progress >= mission.target) {
      mission.progress = mission.target;
      mission.completed = true;
      addXP(mission.xpReward);
    }
  }
}

// ==========================================
// REST ENDPOINTS
// ==========================================

// 1. Get Curriculum
app.get('/api/curriculum', (req, res) => {
  // Curriculum is imported on client-side, but let's provide a config-safe dynamic return if requested
  res.json({ success: true });
});

// 2. Get Student Profile & Stats
app.get('/api/student/progress', (req, res) => {
  res.json({
    progress: userProgress,
    studentModel: studentModel
  });
});

// 3. Reset/Update Student Stats
app.post('/api/student/progress', (req, res) => {
  const { name, dailyGoalMinutes, role } = req.body;
  if (name !== undefined) userProgress.name = name;
  if (dailyGoalMinutes !== undefined) userProgress.dailyGoalMinutes = Number(dailyGoalMinutes);
  if (role !== undefined) userProgress.role = role;
  res.json({ success: true, progress: userProgress });
});

// 4. Get Chat History
app.get('/api/chat/history', (req, res) => {
  res.json({ chatHistory });
});

// 5. Pin / Bookmark Chat Messages
app.post('/api/chat/pin', (req, res) => {
  const { messageId } = req.body;
  const msg = chatHistory.find(m => m.id === messageId);
  if (msg) {
    msg.isPinned = !msg.isPinned;
    res.json({ success: true, isPinned: msg.isPinned });
  } else {
    res.status(404).json({ error: 'Message not found' });
  }
});

app.post('/api/chat/bookmark', (req, res) => {
  const { messageId } = req.body;
  const msg = chatHistory.find(m => m.id === messageId);
  if (msg) {
    msg.isBookmarked = !msg.isBookmarked;
    res.json({ success: true, isBookmarked: msg.isBookmarked });
  } else {
    res.status(404).json({ error: 'Message not found' });
  }
});

// 6. AI Tutor Chat Socratic Interface
app.post('/api/chat/message', async (req, res) => {
  const { message, mode, category } = req.body as { message: string; mode: TeachingMode; category: RealLifeCategory };

  if (!message) {
    return res.status(400).json({ error: 'Message content required' });
  }

  // Create user chat record
  const userMsg: ChatMessage = {
    id: `msg-usr-${Date.now()}`,
    role: 'user',
    text: message,
    timestamp: new Date().toISOString(),
    mode,
    contextCategory: category
  };
  chatHistory.push(userMsg);

  // Update daily mission
  updateDailyMission('mis-1', 1);

  // If Gemini API Key is missing or default, fall back gracefully with a premium Socratic mock solver
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const mockTutorResponse = getMockSocraticResponse(message, mode, category);
    const mockModelUpdate = getRandomModelUpdate();
    
    // Apply state change
    Object.assign(studentModel, mockModelUpdate);
    userProgress.todayMinutes += 2;

    const modelMsg: ChatMessage = {
      id: `msg-model-${Date.now()}`,
      role: 'model',
      text: mockTutorResponse,
      timestamp: new Date().toISOString(),
      mode,
      contextCategory: category,
      modelUpdate: mockModelUpdate
    };
    chatHistory.push(modelMsg);

    return res.json({
      success: true,
      message: modelMsg,
      studentModel
    });
  }

  try {
    // Build context-rich prompt for Socratic Tutor Chat
    const systemInstruction = `You are MathMentor AI, an elite Socratic mathematics teacher for Grade 9-12. 
YOUR PRIMARY ABSOLUTE RULE: Never give the direct final answer. Instead, behave like a real private teacher:
- Use guided questioning, step-by-step scaffolds, and visual/conceptual explanations.
- Adapt your teaching style based on the requested teaching mode: ${mode}.
- Use real-life context examples when teaching, focusing on the category: ${category}.
- Highlight conceptual underpinnings rather than answer formulas.
- Evaluate student understanding. If they make a mistake, gently point it out using Socratic inquiry.
- Keep your formatting extremely elegant. Use Markdown and LaTeX where appropriate (e.g., $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$). Make sure backslashes are escaped correctly.
- Provide a summary of how the student is doing in JSON format at the very end of your response, wrapped inside a \`<model_update>\` tag, containing partial properties of the StudentModel to update: understandingScore (change of -5 to +5), confidenceScore, masteryScore, weakTopics (array), strongTopics (array), commonMistakes (array). For example:
<model_update>
{
  "understandingScore": 76,
  "confidenceScore": 70,
  "masteryScore": 64,
  "weakTopics": ["quadratics"],
  "strongTopics": ["slopes"]
}
</model_update>
Ensure that your chat feedback is fully complete, highly helpful, and conversational.`;

    const chatSession = chatHistory.slice(-10).map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        { role: 'user', parts: [{ text: `Student says: "${message}"` }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || '';

    // Extract potential student model update from replyText
    let cleanedText = replyText;
    let modelUpdate: Partial<StudentModel> = {};

    const match = replyText.match(/<model_update>([\s\S]*?)<\/model_update>/);
    if (match) {
      try {
        modelUpdate = JSON.parse(match[1].trim());
        cleanedText = replyText.replace(/<model_update>([\s\S]*?)<\/model_update>/, '').trim();
      } catch (err) {
        console.error('Failed to parse model update JSON', err);
      }
    }

    // Apply model updates
    if (modelUpdate) {
      if (modelUpdate.understandingScore) studentModel.understandingScore = Math.max(0, Math.min(100, modelUpdate.understandingScore));
      if (modelUpdate.confidenceScore) studentModel.confidenceScore = Math.max(0, Math.min(100, modelUpdate.confidenceScore));
      if (modelUpdate.masteryScore) studentModel.masteryScore = Math.max(0, Math.min(100, modelUpdate.masteryScore));
      if (modelUpdate.weakTopics) studentModel.weakTopics = Array.from(new Set([...studentModel.weakTopics, ...modelUpdate.weakTopics])).slice(-5);
      if (modelUpdate.strongTopics) studentModel.strongTopics = Array.from(new Set([...studentModel.strongTopics, ...modelUpdate.strongTopics])).slice(-5);
      if (modelUpdate.commonMistakes) studentModel.commonMistakes = Array.from(new Set([...studentModel.commonMistakes, ...modelUpdate.commonMistakes])).slice(-5);
    }

    const modelMsg: ChatMessage = {
      id: `msg-model-${Date.now()}`,
      role: 'model',
      text: cleanedText,
      timestamp: new Date().toISOString(),
      mode,
      contextCategory: category,
      modelUpdate: Object.keys(modelUpdate).length > 0 ? modelUpdate : undefined
    };
    chatHistory.push(modelMsg);

    res.json({
      success: true,
      message: modelMsg,
      studentModel
    });

  } catch (error: any) {
    console.error('Gemini API Error:', error);
    // Graceful fallback
    const fallbackResponse = `Let's break this down together. I noticed you might be wrestling with that concept. Let's look at ${category === 'dailyLife' ? 'a daily life application' : 'a ' + category + ' application'}. Can you tell me what the first step should be if we write down the formula?`;
    const fallbackMsg: ChatMessage = {
      id: `msg-model-${Date.now()}`,
      role: 'model',
      text: fallbackResponse,
      timestamp: new Date().toISOString(),
      mode,
      contextCategory: category
    };
    chatHistory.push(fallbackMsg);
    res.json({ success: true, message: fallbackMsg, studentModel });
  }
});

// 7. Dynamic Practice Question Generation
app.post('/api/practice/generate', async (req, res) => {
  const { topicId, topicTitle, difficulty, type } = req.body as {
    topicId: string;
    topicTitle: string;
    difficulty: QuestionDifficulty;
    type: QuestionType;
  };

  const defaultQuestion = getMockQuestion(topicId, topicTitle, difficulty, type);

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return res.json({ success: true, question: defaultQuestion });
  }

  try {
    const prompt = `Generate a high-quality mathematics practice question for a student studying:
Grade levels: Grade 9-12.
Topic: ${topicTitle} (id: ${topicId}).
Difficulty level: ${difficulty}.
Question Type: ${type}.

You MUST return a JSON object strictly matching the structure below:
{
  "id": "q-${Date.now()}",
  "topicId": "${topicId}",
  "topicTitle": "${topicTitle}",
  "title": "Short descriptive title of the problem",
  "question": "A beautifully worded, educational problem statement. Use markdown & LaTeX if helpful.",
  "type": "${type}",
  "difficulty": "${difficulty}",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": "The exact correct answer or final value matching one of options if multiple choice, or clear scalar output",
  "steps": [
    "Step 1: First hint or logical checkpoint",
    "Step 2: Second guided hint",
    "Step 3: Final step resolution hint"
  ],
  "explanation": "Deep conceptual explanation of why the answer is correct.",
  "alternativeSolution": "Alternative conceptual solution or visualization tip.",
  "commonMistakes": ["Typical pitfall 1", "Typical pitfall 2"],
  "relatedConcepts": ["Prerequisite 1", "Next logical concept"]
}

For question types:
- multiple_choice: include exactly 4 options.
- fill_blank: provide a clear exact word/number as correctAnswer.
- word_problem: build real-world scenario.
- proof: build structural verification.

Ensure correct LaTeX escaping (e.g. use double backslashes for formulae). Do not return markdown wraps other than pure JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            question: { type: Type.STRING },
            type: { type: Type.STRING },
            difficulty: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            correctAnswer: { type: Type.STRING },
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            explanation: { type: Type.STRING },
            alternativeSolution: { type: Type.STRING },
            commonMistakes: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            relatedConcepts: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ['title', 'question', 'type', 'difficulty', 'correctAnswer', 'explanation']
        }
      }
    });

    const parsedQuestion = JSON.parse(response.text || '{}') as PracticeQuestion;
    parsedQuestion.id = `q-ai-${Date.now()}`;
    parsedQuestion.topicId = topicId;
    parsedQuestion.topicTitle = topicTitle;

    res.json({
      success: true,
      question: parsedQuestion
    });

  } catch (error) {
    console.error('Failed to generate dynamic question, falling back:', error);
    res.json({ success: true, question: defaultQuestion });
  }
});

// 8. Practice Question Submission / Interactive Review
app.post('/api/practice/submit', async (req, res) => {
  const { question, studentAnswer, timeSpentSeconds, hintCountUsed } = req.body as {
    question: PracticeQuestion;
    studentAnswer: string;
    timeSpentSeconds: number;
    hintCountUsed: number;
  };

  if (!question) {
    return res.status(400).json({ error: 'Question parameter missing' });
  }

  // Check correctness
  const isCorrect = String(studentAnswer).trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase();

  // Gamification rewards
  let xpEarned = 0;
  if (isCorrect) {
    if (question.difficulty === 'very_easy') xpEarned = 20;
    else if (question.difficulty === 'easy') xpEarned = 40;
    else if (question.difficulty === 'medium') xpEarned = 70;
    else if (question.difficulty === 'hard') xpEarned = 120;
    else if (question.difficulty === 'olympiad') xpEarned = 200;

    // Daily streak reward bonus
    xpEarned += userProgress.streak * 2;
    addXP(xpEarned);

    // Update Daily Mission
    if (question.difficulty === 'medium' || question.difficulty === 'hard') {
      updateDailyMission('mis-2', 1);
    }

    // Update Student Model
    studentModel.masteryScore = Math.min(100, studentModel.masteryScore + 3);
    studentModel.understandingScore = Math.min(100, studentModel.understandingScore + 2);
    studentModel.confidenceScore = Math.min(100, studentModel.confidenceScore + 4);

    // Shift topics
    studentModel.strongTopics = Array.from(new Set([...studentModel.strongTopics, question.topicTitle])).slice(-5);
    studentModel.weakTopics = studentModel.weakTopics.filter(t => t !== question.topicTitle);
  } else {
    // Punish slightly
    studentModel.confidenceScore = Math.max(0, studentModel.confidenceScore - 2);
    studentModel.weakTopics = Array.from(new Set([...studentModel.weakTopics, question.topicTitle])).slice(-5);
    if (question.commonMistakes && question.commonMistakes.length > 0) {
      studentModel.commonMistakes = Array.from(new Set([...studentModel.commonMistakes, question.commonMistakes[0]])).slice(-5);
    }
  }

  studentModel.hintCount += hintCountUsed;
  studentModel.lastReviewDate = new Date().toISOString();

  // Save Attempt
  const attempt: QuestionAttempt = {
    id: `attempt-${Date.now()}`,
    questionId: question.id,
    studentAnswer,
    isCorrect,
    timestamp: new Date().toISOString(),
    timeSpentSeconds,
    hintCountUsed,
    feedback: {
      isCorrect,
      explanation: question.explanation,
      socraticHint: isCorrect ? undefined : (question.steps?.[0] || 'Try breaking down the terms and isolating the variable.'),
      commonMistakeDetected: isCorrect ? undefined : (question.commonMistakes?.[0] || 'Carefully check sign changes when shifting terms across brackets.')
    }
  };
  attempts.push(attempt);

  res.json({
    success: true,
    attempt,
    xpEarned,
    studentModel,
    userProgress
  });
});

// 9. Parent Portal Data
app.get('/api/parent/dashboard', (req, res) => {
  const data: ParentDashboardData = {
    childName: userProgress.name,
    childEmail: userProgress.email,
    learningHours: [
      { date: 'Mon', hours: 0.4 },
      { date: 'Tue', hours: 0.6 },
      { date: 'Wed', hours: 0.5 },
      { date: 'Thu', hours: 0.8 },
      { date: 'Fri', hours: 0.3 },
      { date: 'Sat', hours: 1.2 },
      { date: 'Sun', hours: 0.5 },
    ],
    mastery: studentModel.masteryScore,
    weakTopics: studentModel.weakTopics.map((topic, index) => ({ name: topic, score: Math.max(30, 60 - index * 10) })),
    dailyActivity: [
      { date: 'Today', action: 'Chat Interaction', description: 'Investigated Socratic derivations of quadratic roots' },
      { date: 'Yesterday', action: 'Practice Quiz', description: 'Completed slope intercept challenges with 80% accuracy' },
      { date: '3 days ago', action: 'Lesson Complete', description: 'Unlocked Pythagorean geometry visualization' }
    ],
    recommendations: [
      'Encourage regular review of sign rules during quadratic multiplication.',
      'Allow visual aids like graph plots to establish connections between rate parameters and line tilts.',
      'Slightly increase daily learning goal to 35 minutes to build robust stamina for long-term mastery.'
    ]
  };
  res.json({ success: true, data });
});

// 10. Teacher Portal Data
app.get('/api/teacher/dashboard', (req, res) => {
  const data: TeacherDashboardData = {
    students: [
      { id: 'st-1', name: 'Alex Mercer', email: 'eakkasit@gmail.com', level: userProgress.level, xp: userProgress.xp, streak: userProgress.streak, masteryScore: studentModel.masteryScore, recentActivity: 'Just active', weakConcepts: studentModel.weakTopics },
      { id: 'st-2', name: 'Zack Ryder', email: 'zack.ryder@highschool.edu', level: 4, xp: 3200, streak: 8, masteryScore: 84, recentActivity: '2 hours ago', weakConcepts: ['Calculus limits', 'Derivative rules'] },
      { id: 'st-3', name: 'Leah Organa', email: 'leah@galaxy.net', level: 2, xp: 950, streak: 3, masteryScore: 55, recentActivity: 'Yesterday', weakConcepts: ['Symmetric matrices', 'Vector products'] },
      { id: 'st-4', name: 'Peter Parker', email: 'spidey@oscorp.com', level: 5, xp: 4800, streak: 12, masteryScore: 92, recentActivity: '5 mins ago', weakConcepts: ['Olympiad bounds'] }
    ],
    weakConceptsHeatmap: [
      { concept: 'Quadratic Discriminants sign flips', studentCount: 14, severity: 'high' },
      { concept: 'Rate of Change rises over runs', studentCount: 8, severity: 'medium' },
      { concept: 'Pythagorean Hypotenuse radicals', studentCount: 4, severity: 'low' },
      { concept: 'Derivative Power Rule notation', studentCount: 11, severity: 'high' }
    ],
    classAnalytics: {
      averageMastery: 73,
      averageTimeSpent: 165, // minutes per week
      averageAccuracy: 78,
      totalAssignmentsSubmitted: 42
    }
  };
  res.json({ success: true, data });
});

// ==========================================
// FALLBACK ENGINES / SOCRATIC GENERATORS
// ==========================================

function getMockSocraticResponse(userMessage: string, mode: TeachingMode, category: RealLifeCategory): string {
  const msg = userMessage.toLowerCase();
  
  const greetings = ['hello', 'hi', 'hey', 'tutor', 'mentor'];
  if (greetings.some(g => msg.includes(g))) {
    return `Greetings! I am absolutely delighted to work with you. 

As your adaptive math mentor, we can customize your Socratic training. Tell me, which area are we exploring?
- **Linear equations** ($$y = mx + b$$)
- **Pythagorean Theorem** ($$a^2 + b^2 = c^2$$)
- **Quadratic Formula** ($$x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$$)

Let me know which **real-world context** you like today! (Sports, Gaming, Finance, or Engineering). What is your first reaction to seeing one of these equations?`;
  }

  if (msg.includes('slope') || msg.includes('linear') || msg.includes('y = mx + b')) {
    if (mode === 'eli10') {
      return `Imagine you are playing a video game where your character starts with **$15** (that's our $$b$$!). Every quest you complete earns you **$2** (that's our speed or slope, $$m$$!).

If you complete $$x$$ quests, how much total money $$y$$ will you have? Can you formulate this relationship?`;
    }
    if (category === 'sports') {
      return `Let's use a sports scenario! A soccer team starts with a base rating of 1200 points ($$b = 1200$$). For each match they win, their rating rises by exactly 15 points ($$m = 15$$). 
      
If they win $$x$$ matches, how would we write the equation for their final score $$y$$? What does the $$x$$ represent in our coordinate axis?`;
    }
    return `When looking at $$y = mx + b$$, the slope $$m$$ measures the steepness. Think of it as **rise over run**.

If we have a line $$y = 3x - 2$$, and we increase the $$x$$ value by 1 unit, by how many units does the $$y$$ value change? Think about the constant rate of growth!`;
  }

  if (msg.includes('pythagorean') || msg.includes('triangle') || msg.includes('a^2')) {
    if (mode === 'visual') {
      return `Let's visualize this. Draw a right-angled triangle. 
- Along side $$a$$ (vertical), build a perfect square.
- Along side $$b$$ (horizontal), build another perfect square.
- Now, look at the longest side, the diagonal hypotenuse $$c$$. 

The magic of geometry is that if you slice up square $$a$$ and square $$b$$, they fit perfectly inside the square built on $$c$$! 

If $$a = 3$$ and $$b = 4$$, what would be the area of square $$a$$ and square $$b$$ combined?`;
    }
    return `In any right-angled triangle, the relationship is given by $$a^2 + b^2 = c^2$$. 

Imagine you are a civil engineer building a support wire. The pole is 5 meters high ($$a$$), and the wire anchors 12 meters from the base of the pole ($$b$$). 

To ensure the wire has zero slack, how long must the wire ($$c$$) be? Try calculating the sum of the squares first!`;
  }

  return `Interesting thought! Let's examine that carefully. In our mathematics framework, we always look for the structural cause.

If you are designing a program to automate this step, what is the core input parameter you would ask the user to specify? Let's trace it back to basic variables.`;
}

function getRandomModelUpdate(): Partial<StudentModel> {
  return {
    understandingScore: Math.min(100, studentModel.understandingScore + Math.floor(Math.random() * 3) + 1),
    confidenceScore: Math.min(100, studentModel.confidenceScore + Math.floor(Math.random() * 2) + 1),
    masteryScore: Math.min(100, studentModel.masteryScore + 1)
  };
}

function getMockQuestion(topicId: string, topicTitle: string, difficulty: QuestionDifficulty, type: QuestionType): PracticeQuestion {
  return {
    id: `q-mock-${Date.now()}`,
    topicId,
    topicTitle,
    title: `Exploring ${topicTitle}`,
    question: `A line has a y-intercept at $$(0, -3)$$ and passes through the point $$(2, 5)$$. 

What is the slope of this line? Use the formula $$m = \\frac{y_2 - y_1}{x_2 - x_1}$$ to calculate.`,
    type: 'multiple_choice',
    difficulty: 'medium',
    options: ['2', '4', '1', '5'],
    correctAnswer: '4',
    steps: [
      'Identify the coordinates: Point 1 is (0, -3) and Point 2 is (2, 5).',
      'Calculate the difference in y: 5 - (-3) = 8.',
      'Calculate the difference in x: 2 - 0 = 2.',
      'Divide rise by run to find m.'
    ],
    explanation: 'The slope is calculated as (5 - (-3)) / (2 - 0) = 8 / 2 = 4.',
    alternativeSolution: 'You can plot both points on coordinate axes and count how many steps you climb up (8 units) for every 2 steps you take to the right.',
    commonMistakes: ['Subtracting coordinates in reverse order: (y2 - y1) / (x1 - x2)', 'Sign errors like 5 - (-3) = 2'],
    relatedConcepts: ['Slope-intercept form', 'Rise over Run ratios']
  };
}

// ==========================================
// VITE DEV SERVER / STATIC SERVING MIDDLEWARE
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[MathMentor AI Server] Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
