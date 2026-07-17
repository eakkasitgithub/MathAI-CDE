import { Course, GradeLevel } from './types';

export const CURRICULUM: Course[] = [
  {
    grade: 'grade-9',
    topics: [
      {
        id: 'g9-linear-equations',
        title: 'Linear Equations & Graphs',
        description: 'Explore the foundations of algebra: solving for variables, plotting straight lines, and understanding rate of change.',
        lessons: [
          {
            id: 'g9-linear-1',
            title: 'Slope-Intercept Form (y = mx + b)',
            description: 'Understand how changing slope (m) and y-intercept (b) affects a straight line.',
            concept: 'The slope-intercept form represents a linear relation where "m" is the constant rate of change (rise over run) and "b" is the initial value or y-intercept.',
            visualizationType: 'interactive',
            visualizationData: { type: 'line-graph', m: 2, b: -1 },
            realLifeExamples: {
              sports: 'A runner starts 10 meters ahead of a line (b = 10) and runs at a constant speed of 4 m/s (m = 4). Distance = 4t + 10.',
              finance: 'A cell phone plan costs $15 per month base fee (b = 15) plus $0.05 per megabyte of data used (m = 0.05). Total = 0.05x + 15.',
              engineering: 'A material expands linearly under heat. Initial length at 0°C is 120mm (b = 120), expanding 0.005mm per degree Celsius (m = 0.005).',
              dailyLife: 'A taxi charges $5 flat rate and $2 per mile traveled.'
            },
            interactiveExplanation: {
              prompt: 'Adjust m and b to see how the line tilts and shifts.',
              steps: [
                { label: 'Slope (m)', formula: 'm = (y2 - y1) / (x2 - x1)', description: 'Controls the steepness. Positive tilts up, negative tilts down, zero is horizontal.' },
                { label: 'Intercept (b)', formula: 'b = value of y when x = 0', description: 'Moves the line up or down the vertical axis.' }
              ]
            },
            knowledgeCheck: [
              {
                question: 'In the equation y = -3x + 5, what is the slope and y-intercept?',
                options: [
                  'Slope = 3, Intercept = 5',
                  'Slope = -3, Intercept = 5',
                  'Slope = 5, Intercept = -3',
                  'Slope = -3, Intercept = -5'
                ],
                answerIndex: 1,
                explanation: 'Matching y = mx + b, m = -3 (slope) and b = 5 (y-intercept).'
              }
            ],
            summary: 'The slope-intercept equation y = mx + b is the easiest way to graph a line. It shows you the start state (b) and the speed of growth (m).'
          },
          {
            id: 'g9-linear-2',
            title: 'Pythagorean Theorem',
            description: 'Discover the classic geometric relationship between the sides of a right-angled triangle.',
            concept: 'In any right-angled triangle, the area of the square whose side is the hypotenuse (the side opposite the right angle, c) is equal to the sum of the areas of the squares whose sides are the two legs (a and b).',
            visualizationType: 'geometry',
            visualizationData: { a: 3, b: 4, c: 5 },
            realLifeExamples: {
              sports: 'A baseball fielder throws a ball from third base directly to first base across a square diamond of 90 ft sides.',
              programming: 'Calculating the Euclidean distance between two pixels on a screen: distance = sqrt((x2-x1)^2 + (y2-y1)^2).',
              engineering: 'A carpenter wants to ensure a corner is square (90°). They measure 3 feet along one wall, 4 feet along the adjacent wall, and verify the diagonal is exactly 5 feet.'
            },
            interactiveExplanation: {
              prompt: 'Change side lengths and observe how c is derived.',
              steps: [
                { label: 'Equation', formula: 'a² + b² = c²', description: 'c is always the longest side, opposite to the 90° angle.' },
                { label: 'Hypotenuse', formula: 'c = √(a² + b²)', description: 'Take the square root of the sum of squared legs to find the diagonal.' }
              ]
            },
            knowledgeCheck: [
              {
                question: 'A right triangle has legs of length 6 cm and 8 cm. What is the length of the hypotenuse?',
                options: [
                  '10 cm',
                  '14 cm',
                  '100 cm',
                  '12 cm'
                ],
                answerIndex: 0,
                explanation: '6² + 8² = 36 + 64 = 100. The square root of 100 is 10.'
              }
            ],
            summary: 'The Pythagorean Theorem links geometry and algebra, serving as the basis for the distance formula, coordinate geometry, and trigonometry.'
          }
        ]
      }
    ]
  },
  {
    grade: 'grade-10',
    topics: [
      {
        id: 'g10-quadratic',
        title: 'Quadratic Equations & parabolas',
        description: 'Understand curves, parabolas, and solving second-degree equations (ax² + bx + c = 0).',
        lessons: [
          {
            id: 'g10-quad-1',
            title: 'The Quadratic Formula',
            description: 'Solve any quadratic equation using a reliable algebraic recipe.',
            concept: 'For any equation of the form ax² + bx + c = 0, the roots can be found using the quadratic formula, governed by the discriminant (b² - 4ac) which determines the number of real roots.',
            visualizationType: 'interactive',
            visualizationData: { a: 1, b: -2, c: -3 },
            realLifeExamples: {
              sports: 'A football kicked in the air follows a parabolic path. Its height over time h(t) = -16t² + v0*t + h0.',
              business: 'A company notices profit is parabolic. Profit increases with price up to an optimal level, then decreases as demand falls: Profit = -2p² + 120p - 1000.',
              physics: 'An object dropped from a tower falls distance s = 0.5 * g * t² where g is acceleration due to gravity.'
            },
            interactiveExplanation: {
              prompt: 'Examine how the values of a, b, and c stretch, shift, and flip the parabola.',
              steps: [
                { label: 'Formula', formula: 'x = [-b ± √(b² - 4ac)] / 2a', description: 'The formula produces two answers (due to ±) which represent where the curve crosses the x-axis.' },
                { label: 'Discriminant', formula: 'D = b² - 4ac', description: 'If D > 0, two real roots. If D = 0, one real root. If D < 0, zero real roots (roots are complex numbers).' }
              ]
            },
            knowledgeCheck: [
              {
                question: 'What does a negative discriminant (b² - 4ac < 0) tell us about the graph of the parabola?',
                options: [
                  'The parabola opens downwards.',
                  'The parabola crosses the x-axis exactly twice.',
                  'The parabola does not cross the x-axis.',
                  'The parabola is a straight line.'
                ],
                answerIndex: 2,
                explanation: 'When the discriminant is negative, there are no real solutions, meaning the parabola stays entirely above or below the x-axis and never crosses it.'
              }
            ],
            summary: 'Quadratic equations govern curves and acceleration. The quadratic formula is a universal toolkit for finding where these curves cross zero.'
          }
        ]
      }
    ]
  },
  {
    grade: 'grade-11',
    topics: [
      {
        id: 'g11-logarithms',
        title: 'Exponential & Logarithmic Functions',
        description: 'Understand compound growth, half-lives, and how logarithms undo exponential equations.',
        lessons: [
          {
            id: 'g11-log-1',
            title: 'Introduction to Logarithms',
            description: 'Learn to think in terms of exponents. Logarithms answer: "To what power must we raise the base?"',
            concept: 'The logarithm log_b(x) = y is mathematically equivalent to b^y = x. It represents the inverse of an exponential function.',
            visualizationType: 'graph',
            visualizationData: { base: 2 },
            realLifeExamples: {
              finance: 'Compound interest calculations: Solving how long it takes to double your money. t = log(2) / log(1 + r).',
              physics: 'The Richter scale for measuring earthquake intensity: magnitude = log_10(A / A0).',
              programming: 'Binary search complexity is logarithmic O(log N). Doubling the data size only adds a single step!'
            },
            interactiveExplanation: {
              prompt: 'Toggle between exponential base-10 and logarithmic values.',
              steps: [
                { label: 'Base definition', formula: 'log_b(x) = y  ⇔  b^y = x', description: 'Log asks "how many times do I multiply the base to get x?"' },
                { label: 'Common Log', formula: 'log(100) = 2', description: 'If no base is specified, base 10 is assumed. 10² = 100.' }
              ]
            },
            knowledgeCheck: [
              {
                question: 'What is the value of log_3(81)?',
                options: [
                  '27',
                  '9',
                  '4',
                  '3'
                ],
                answerIndex: 2,
                explanation: 'Because 3 to the power of 4 is 81 (3 * 3 * 3 * 3 = 81), log_3(81) = 4.'
              }
            ],
            summary: 'Logarithms let us scale down incredibly fast-growing processes (exponential growth) into linear, easy-to-understand scales.'
          }
        ]
      }
    ]
  },
  {
    grade: 'grade-12',
    topics: [
      {
        id: 'g12-calculus',
        title: 'Differential Calculus',
        description: 'Analyze rates of change, tangents, optimization, and how derivatives explain motion.',
        lessons: [
          {
            id: 'g12-calc-1',
            title: 'Concept of the Derivative',
            description: 'Discover the mathematics of instantaneous change. Take the limit of average velocity to find exact speed.',
            concept: 'The derivative represents the rate at which a function is changing at any given point. Geometrically, it is the slope of the tangent line to the curve.',
            visualizationType: 'interactive',
            visualizationData: { function: 'x^2', x: 2, slope: 4 },
            realLifeExamples: {
              physics: 'Velocity is the derivative of position with respect to time (v = ds/dt). Acceleration is the derivative of velocity (a = dv/dt).',
              business: 'Marginal Cost is the derivative of total cost. It represents the cost of producing one additional unit.',
              sports: 'The spin of a basketball on a rim can be optimized by finding the peak of a curve where the derivative equals zero.'
            },
            interactiveExplanation: {
              prompt: 'Observe the secant line turning into a tangent line as the interval h approaches zero.',
              steps: [
                { label: 'The Limit Definition', formula: "f'(x) = lim(h->0) [f(x+h) - f(x)] / h", description: 'Shrink the distance h between two points to zero to find the exact slope at that instant.' },
                { label: 'Power Rule', formula: 'd/dx (x^n) = n * x^(n-1)', description: 'A convenient shortcut for finding derivatives of polynomials without using limits every time.' }
              ]
            },
            knowledgeCheck: [
              {
                question: "What is the derivative of f(x) = 3x² + 5x - 7 with respect to x?",
                options: [
                  '3x + 5',
                  '6x + 5',
                  '6x² + 5',
                  '6x - 7'
                ],
                answerIndex: 1,
                explanation: 'Using the power rule: d/dx(3x²) = 6x, d/dx(5x) = 5, and d/dx(-7) = 0. Summing them yields 6x + 5.'
              }
            ],
            summary: 'Derivatives allow us to look inside a process to see exactly how fast it is changing at any single fraction of a microsecond.'
          }
        ]
      }
    ]
  }
];

export const KNOWLEDGE_GRAPH_NODES = [
  // Grade 9
  { id: 'slope-intercept', label: 'y = mx + b', type: 'lesson', mastery: 85, prerequisites: [] },
  { id: 'pythagorean-theorem', label: 'Pythagorean Theorem', type: 'lesson', mastery: 90, prerequisites: [] },
  { id: 'linear-graphs', label: 'Linear Graphing', type: 'topic', mastery: 87, prerequisites: ['slope-intercept'] },
  
  // Grade 10
  { id: 'quadratic-formula', label: 'Quadratic Formula', type: 'lesson', mastery: 40, prerequisites: ['slope-intercept'] },
  { id: 'curves-and-parabolas', label: 'Parabolas', type: 'topic', mastery: 35, prerequisites: ['quadratic-formula'] },
  
  // Grade 11
  { id: 'exponential-growth', label: 'Exponential Growth', type: 'lesson', mastery: 15, prerequisites: ['curves-and-parabolas'] },
  { id: 'logarithms-intro', label: 'Logarithms', type: 'lesson', mastery: 10, prerequisites: ['exponential-growth'] },
  
  // Grade 12
  { id: 'limit-definition', label: 'Limits', type: 'lesson', mastery: 0, prerequisites: ['slope-intercept', 'curves-and-parabolas'] },
  { id: 'derivatives', label: 'Derivatives', type: 'lesson', mastery: 0, prerequisites: ['limit-definition'] },
  { id: 'differential-calculus', label: 'Calculus', type: 'topic', mastery: 0, prerequisites: ['derivatives'] }
];

export const KNOWLEDGE_GRAPH_LINKS = [
  { source: 'slope-intercept', target: 'linear-graphs', type: 'subtopic' },
  { source: 'slope-intercept', target: 'quadratic-formula', type: 'dependency' },
  { source: 'curves-and-parabolas', target: 'exponential-growth', type: 'dependency' },
  { source: 'exponential-growth', target: 'logarithms-intro', type: 'dependency' },
  { source: 'slope-intercept', target: 'limit-definition', type: 'dependency' },
  { source: 'curves-and-parabolas', target: 'limit-definition', type: 'dependency' },
  { source: 'limit-definition', target: 'derivatives', type: 'dependency' },
  { source: 'derivatives', target: 'differential-calculus', type: 'subtopic' }
];
