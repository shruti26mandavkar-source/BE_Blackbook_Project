// Function to filter technical cases based on query with weighted scoring
export const getTechnicalCases = (query) => {
  if (!query) return [];
  const queryWords = query.toLowerCase().split(/\s+/).filter(word => word.length > 2);
  
  if (queryWords.length === 0) return [];

  return technicalCases
    .map(item => {
      let matchScore = 0;
      const problemStatement = item.problem_statement.toLowerCase();
      const category = item.category.toLowerCase();
      const tags = item.tags.map(t => t.toLowerCase());
      const steps = item.steps.map(s => s.toLowerCase());

      queryWords.forEach(word => {
        // Priority 1: Exact or partial match in the Problem Statement (Highest Weight)
        if (problemStatement.includes(word)) matchScore += 10;
        
        // Priority 2: Match in tags
        if (tags.some(tag => tag.includes(word))) matchScore += 8;
        
        // Priority 3: Match in Category
        if (category.includes(word)) matchScore += 5;
        
        // Priority 4: Match in the solution text or steps (Lowest Weight)
        if (item.solution.toLowerCase().includes(word)) matchScore += 2;
        if (steps.some(step => step.includes(word))) matchScore += 1;
      });

      return { ...item, matchScore };
    })
    .filter(item => item.matchScore > 0) // Only return items that actually matched
    .sort((a, b) => b.matchScore - a.matchScore); // Sort by highest relevance
};

export const technicalCases = [
  {
    "problem_statement": "Safety precautions for HVAC maintenance",
    "category": "HVAC",
    "solution": "Prioritize electrical isolation and proper PPE to prevent injuries during HVAC service.",
    "steps": [
      "1. Electrical Isolation: Locate the disconnect switch or circuit breaker and perform Lockout/Tagout (LOTO) procedures.",
      "2. Capacitor Discharge: Use an insulated screwdriver or discharge tool to safely bleed remaining energy from run/start capacitors.",
      "3. PPE Usage: Always wear safety glasses, insulated gloves, and non-slip boots before opening unit panels.",
      "4. Moving Parts: Ensure fan blades have reached a complete standstill before inspecting the housing or motor.",
      "5. Refrigerant Safety: Wear gloves when handling lines to avoid refrigerant burns (frostbite) from high-pressure leaks.",
      "6. Chemical Safety: Use respirators if applying coil cleaners in confined or poorly ventilated areas."
    ],
    "tags": ["hvac", "safety", "maintenance", "electrical", "refrigerant", "ppe", "precautions"]
  },
  {
    "problem_statement": "Industrial motor overheating",
    "category": "Mechanical",
    "solution": "Check ventilation, bearings, and load. Clean dust and lubricate bearings.",
    "steps": [
      "1. Disconnect power and lock out/tag out",
      "2. Inspect ventilation slots for dust blockage - clean thoroughly",
      "3. Check bearings for wear/noise - lubricate per manufacturer specs",
      "4. Measure voltage and current - verify within nameplate ratings",
      "5. Verify motor load not exceeding 80% capacity"
    ],
    "tags": ["motor", "overheat", "bearing", "ventilation", "dust"]
  },
  {
    "problem_statement": "Three phase motor not starting",
    "category": "Electrical",
    "solution": "Verify power supply, fuses, winding continuity.",
    "steps": [
      "1. Confirm three phase power with multimeter",
      "2. Check all fuses and breakers",
      "3. Test motor windings for continuity",
      "4. Verify rotation sequence L1-L2-L3",
      "5. Reset thermal overload protectors"
    ],
    "tags": ["motor", "phase", "fuse", "winding", "overload"]
  },
  {
    "problem_statement": "Circuit breaker tripping repeatedly",
    "category": "Electrical",
    "solution": "Identify overload or short circuit. Load test breaker.",
    "steps": [
      "1. Reset breaker once and monitor",
      "2. Disconnect loads one by one",
      "3. Measure current with clamp meter",
      "4. Inspect wiring for shorts",
      "5. Replace defective breaker"
    ],
    "tags": ["breaker", "tripping", "overload", "short", "current"]
  },
  {
    "problem_statement": "Pipe leak in plumbing system",
    "category": "plumbing",
    "solution": "Turn off water, apply clamp or epoxy putty.",
    "steps": [
      "1. Turn off water supply valve",
      "2. Dry pipe area completely",
      "3. Apply pipe clamp or epoxy",
      "4. Allow cure time per instructions",
      "5. Test slowly turn water on"
    ],
    "tags": ["pipe", "leakage", "leak", "clamp", "epoxy", "plumbing"]
  }
];

export const mlService = {
  semanticSearch: async (query) => {
    const results = getTechnicalCases(query);
    
    return {
      results: results.map((item, index) => ({
        documentId: `case-${item.problem_statement.slice(0, 20).replace(/\s+/g, '-')}`,
        score: item.matchScore / 100, // Normalize score
        text: `${item.solution}\n\nSteps:\n${item.steps.join('\n')}`,
        metadata: {
          title: item.problem_statement,
          category: item.category,
          solution: item.solution,
          steps: item.steps,
          tags: item.tags,
        },
        confidence: 0.95 - index * 0.05,
      })),
      totalResults: results.length,
      query,
    };
  },
  classifyFault: async (description) => ({
    success: true,
    description,
    classification: {
      category: 'mechanical',
      confidence: 0.85,
    },
  }),
  recordFeedback: async () => ({ success: true }),
};

export const mockAPI = {
  async getKnowledgeCases(query) {
    return getTechnicalCases(query);
  },
};