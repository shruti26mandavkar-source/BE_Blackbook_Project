export const knowledgeCases = [
  {
    "id": 1,
    "title": "Pipe Leak Repair",
    "description": "How to fix leaking pipes in residential plumbing",
    "category": "plumbing",
    "solution": "Turn off water supply, apply epoxy putty or pipe clamp, test repair",
    "steps": [
      "1. Turn off water supply at main valve",
      "2. Identify leak location and dry area",
      "3. Apply epoxy putty or pipe clamp securely",
      "4. Allow epoxy to cure (follow package instructions)",
      "5. Slowly turn water back on and test for leaks"
    ],
    "tools": ["wrench", "epoxy putty", "pipe clamp"],
    "safety": ["Wear gloves", "Eye protection"]
  },
  {
    "id": 2,
    "title": "Electrical Outlet Not Working",
    "description": "Troubleshooting dead electrical outlets",
    "category": "electrical",
    "solution": "Check circuit breaker, test with voltage tester, replace outlet if faulty",
    "steps": [
      "1. Turn off power at circuit breaker",
      "2. Verify no voltage with tester",
      "3. Remove faceplate and test outlet wires",
      "4. Replace faulty outlet if needed",
      "5. Restore power and test"
    ],
    "tools": ["voltage tester", "screwdriver", "wire stripper"],
    "safety": ["Turn off power", "Lockout/tagout"]
  },
  {
    "id": 3,
    "title": "AC Not Cooling",
    "description": "Air conditioner blowing warm air",
    "category": "hvac",
    "solution": "Check thermostat, clean filter, inspect condenser",
    "steps": [
      "1. Check thermostat settings (cool mode)",
      "2. Replace/clean air filter",
      "3. Clear condenser coils of debris",
      "4. Check for ice on evaporator coils",
      "5. Verify fan operation"
    ],
    "tools": ["screwdriver", "fin comb", "multimeter"],
    "safety": ["Turn off power"]
  }
];

export const getKnowledgeCases = (query) => {
  return knowledgeCases.filter(
    (caseItem) =>
      caseItem.title.toLowerCase().includes(query.toLowerCase()) ||
      caseItem.description.toLowerCase().includes(query.toLowerCase()) ||
      caseItem.category.toLowerCase().includes(query.toLowerCase()) ||
      caseItem.steps.some(step => step.toLowerCase().includes(query.toLowerCase()))
  );
};

