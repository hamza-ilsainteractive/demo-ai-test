#!/usr/bin/env node

/**
 * BDD-Code Analyzer
 * Analyzes BDD feature files and cross-references with code files
 * to detect missing requirements and unused code
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Configuration
const CONFIG = {
  bddPath: './BDD',
  codePath: './src',
  testPath: './test',
  jestCucumberPath: './test/jest-cucumber',
  outputPath: './reports'
};

// Ensure reports directory exists
if (!fs.existsSync(CONFIG.outputPath)) {
  fs.mkdirSync(CONFIG.outputPath, { recursive: true });
}

/**
 * Parse BDD feature file to extract scenarios and steps
 */
function parseBDDFile(filePath) {
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  BDD file not found: ${filePath}`);
    return [];
  }

  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  
  const scenarios = [];
  let currentScenario = null;
  let stepCount = 0;
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('Scenario:')) {
      if (currentScenario) {
        currentScenario.stepCount = stepCount;
        scenarios.push(currentScenario);
      }
      currentScenario = {
        name: trimmed.replace('Scenario:', '').trim(),
        steps: [],
        stepCount: 0
      };
      stepCount = 0;
    } else if (trimmed.startsWith('Given') || trimmed.startsWith('When') || trimmed.startsWith('Then') || trimmed.startsWith('And')) {
      if (currentScenario) {
        currentScenario.steps.push(trimmed);
        stepCount++;
      }
    }
  }
  
  if (currentScenario) {
    currentScenario.stepCount = stepCount;
    scenarios.push(currentScenario);
  }
  
  return scenarios;
}

/**
 * Parse jest-cucumber test files to extract scenarios and steps
 */
function parseJestCucumberFiles(pattern) {
  const files = glob.sync(pattern);
  const allScenarios = [];
  
  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const scenarios = extractJestCucumberScenarios(content, file);
    allScenarios.push(...scenarios);
  });
  
  return allScenarios;
}

/**
 * Extract scenarios from jest-cucumber test files
 */
function extractJestCucumberScenarios(content, filePath) {
  const scenarios = [];
  
  // Match test('Scenario name', ({ given, when, then, and }) => {
  const testRegex = /test\('([^']+)',\s*\(\s*\{\s*given,\s*when,\s*then,\s*and\s*\}\s*\)\s*=>\s*\{/g;
  let match;
  
  while ((match = testRegex.exec(content)) !== null) {
    const scenarioName = match[1];
    const scenario = {
      name: scenarioName,
      file: filePath,
      steps: [],
      stepCount: 0,
      type: 'jest-cucumber'
    };
    
    // Extract steps from the test function using a simpler approach
    const steps = extractStepsFromJestCucumberTestSimple(content, match.index);
    scenario.steps = steps;
    scenario.stepCount = steps.length;
    
    scenarios.push(scenario);
  }
  
  return scenarios;
}

/**
 * Extract steps from a jest-cucumber test function
 */
function extractStepsFromJestCucumberTest(content, startIndex) {
  const steps = [];
  
  // Find the opening brace of the test function
  let braceCount = 0;
  let i = startIndex;
  let foundOpeningBrace = false;
  
  // Find the opening brace
  while (i < content.length && !foundOpeningBrace) {
    if (content[i] === '{') {
      foundOpeningBrace = true;
      braceCount = 1;
      i++;
      break;
    }
    i++;
  }
  
  // Now count braces to find the closing brace - need to handle nested braces properly
  while (i < content.length) {
    if (content[i] === '{') {
      braceCount++;
    } else if (content[i] === '}') {
      braceCount--;
      if (braceCount === 0) {
        break;
      }
    }
    i++;
  }
  
  // Extract the test function content
  const testContent = content.substring(startIndex, i);
  
  // Match step definitions: given('step', () => { ... });
  const stepRegex = /(given|when|then|and)\s*\(\s*['"`]([^'"`]+)['"`]/g;
  let stepMatch;
  
  while ((stepMatch = stepRegex.exec(testContent)) !== null) {
    const stepType = stepMatch[1];
    const stepText = stepMatch[2];
    steps.push(`${stepType.charAt(0).toUpperCase() + stepType.slice(1)} ${stepText}`);
  }
  
  return steps;
}

/**
 * Extract steps from a jest-cucumber test function using a simpler approach
 */
function extractStepsFromJestCucumberTestSimple(content, startIndex) {
  const steps = [];
  
  // Find the next test function to determine the end of current test
  const nextTestRegex = /test\('/g;
  nextTestRegex.lastIndex = startIndex + 1;
  const nextTestMatch = nextTestRegex.exec(content);
  
  let endIndex = content.length;
  if (nextTestMatch) {
    endIndex = nextTestMatch.index;
  }
  
  // Extract the test function content
  const testContent = content.substring(startIndex, endIndex);
  
  // Match step definitions: given('step', () => { ... });
  const stepRegex = /(given|when|then|and)\s*\(\s*['"`]([^'"`]+)['"`]/g;
  let stepMatch;
  
  while ((stepMatch = stepRegex.exec(testContent)) !== null) {
    const stepType = stepMatch[1];
    const stepText = stepMatch[2];
    steps.push(`${stepType.charAt(0).toUpperCase() + stepType.slice(1)} ${stepText}`);
  }
  
  return steps;
}

/**
 * Parse code files to extract functions and methods
 */
function parseCodeFiles(pattern) {
  const files = glob.sync(pattern);
  const codeFunctions = [];
  
  files.forEach(file => {
    if (file.includes('.spec.') || file.includes('.test.')) return; // Skip test files
    
    const content = fs.readFileSync(file, 'utf8');
    const functions = extractFunctions(content);
    
    if (functions.length > 0) {
      codeFunctions.push({
        file: file,
        functions: functions
      });
    }
  });
  
  return codeFunctions;
}

/**
 * Extract function names from TypeScript/JavaScript code
 */
function extractFunctions(content) {
  const functions = [];
  
  // Match function declarations
  const functionRegex = /(?:function\s+(\w+)|(\w+)\s*[:=]\s*(?:async\s+)?function|(\w+)\s*[:=]\s*(?:async\s+)?\s*\(|(\w+)\s*\([^)]*\)\s*[:=]\s*(?:async\s+)?\s*\{)/g;
  let match;
  
  while ((match = functionRegex.exec(content)) !== null) {
    const functionName = match[1] || match[2] || match[3] || match[4];
    if (functionName && !functionName.includes('test') && !functionName.includes('spec')) {
      functions.push({
        name: functionName,
        type: 'function'
      });
    }
  }
  
  // Match class methods
  const methodRegex = /(?:public|private|protected)?\s*(\w+)\s*\([^)]*\)\s*[:{]/g;
  while ((match = methodRegex.exec(content)) !== null) {
    const methodName = match[1];
    if (methodName && methodName !== 'constructor' && !methodName.includes('test')) {
      functions.push({
        name: methodName,
        type: 'method'
      });
    }
  }
  
  // Match API endpoints
  const endpointRegex = /@(?:Get|Post|Put|Delete|Patch)\s*\(['"`]([^'"`]+)['"`]\)/g;
  while ((match = endpointRegex.exec(content)) !== null) {
    const endpoint = match[1];
    functions.push({
      name: endpoint,
      type: 'endpoint'
    });
  }
  
  return functions;
}

/**
 * Find missing code for BDD scenarios
 */
function findMissingCode(bddScenarios, codeFunctions) {
  const missingCode = [];
  
  bddScenarios.forEach(scenario => {
    const scenarioKeywords = extractKeywords(scenario.name);
    const hasCode = codeFunctions.some(codeFile => 
      codeFile.functions.some(func => 
        scenarioKeywords.some(keyword => 
          func.name.toLowerCase().includes(keyword.toLowerCase())
        )
      )
    );
    
    if (!hasCode) {
      missingCode.push({
        scenario: scenario.name,
        steps: scenario.steps,
        stepCount: scenario.stepCount,
        keywords: scenarioKeywords,
        issue: 'No corresponding code found'
      });
    }
  });
  
  return missingCode;
}

/**
 * Find missing BDD scenarios for code
 */
function findMissingBDD(bddScenarios, codeFunctions) {
  const missingBDD = [];
  
  codeFunctions.forEach(codeFile => {
    codeFile.functions.forEach(func => {
      if (func.type === 'endpoint' || func.type === 'method') {
        const funcKeywords = extractKeywords(func.name);
        const hasBDD = bddScenarios.some(scenario => 
          scenario.steps.some(step => 
            funcKeywords.some(keyword => 
              step.toLowerCase().includes(keyword.toLowerCase())
            )
          )
        );
        
        if (!hasBDD) {
          missingBDD.push({
            function: func.name,
            file: codeFile.file,
            type: func.type,
            keywords: funcKeywords,
            issue: 'No corresponding BDD scenario found'
          });
        }
      }
    });
  });
  
  return missingBDD;
}

/**
 * Extract keywords from text for matching
 */
function extractKeywords(text) {
  const keywords = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2)
    .filter(word => !['the', 'and', 'with', 'for', 'can', 'should', 'will', 'when', 'then', 'given'].includes(word));
  
  return [...new Set(keywords)]; // Remove duplicates
}

/**
 * Generate analysis report
 */
function generateReport(missingCode, missingBDD, bddScenarios, codeFunctions) {
  const report = `
# 🔍 BDD-Code Analysis Report

## 📊 Summary
- **BDD Scenarios Found**: ${bddScenarios.length}
- **Code Functions Found**: ${codeFunctions.reduce((sum, file) => sum + file.functions.length, 0)}
- **Missing Code Issues**: ${missingCode.length}
- **Missing BDD Issues**: ${missingBDD.length}

## ❌ Missing Code for BDD Scenarios
${missingCode.length === 0 ? '✅ All BDD scenarios have corresponding code' : missingCode.map(item => `
### ${item.scenario}
- **Steps**: ${item.stepCount}
- **Keywords**: ${item.keywords.join(', ')}
- **Issue**: ${item.issue}
- **Steps**:
${item.steps.map(step => `  - ${step}`).join('\n')}
`).join('\n')}

## ❌ Missing BDD Scenarios for Code
${missingBDD.length === 0 ? '✅ All code functions have corresponding BDD scenarios' : missingBDD.map(item => `
### ${item.function}
- **File**: ${item.file}
- **Type**: ${item.type}
- **Keywords**: ${item.keywords.join(', ')}
- **Issue**: ${item.issue}
`).join('\n')}

## 📋 BDD Scenarios Analysis
${bddScenarios.map((scenario, index) => `
### ${index + 1}. ${scenario.name}
- **Type**: ${scenario.type || 'feature-file'}
- **File**: ${scenario.file || 'BDD feature file'}
- **Steps**: ${scenario.stepCount}
- **Keywords**: ${extractKeywords(scenario.name).join(', ')}
- **Status**: ${missingCode.find(item => item.scenario === scenario.name) ? '❌ Missing Code' : '✅ Has Code'}
`).join('\n')}

## 🔧 Code Functions Analysis
${codeFunctions.map(codeFile => `
### ${codeFile.file}
${codeFile.functions.map(func => `
- **${func.name}** (${func.type})
  - Status: ${missingBDD.find(item => item.function === func.name) ? '❌ Missing BDD' : '✅ Has BDD'}
`).join('')}
`).join('\n')}

## 🎯 Recommendations
${missingCode.length > 0 ? `
### Add Missing Code
${missingCode.map(item => `- Implement code for: **${item.scenario}**`).join('\n')}
` : ''}

${missingBDD.length > 0 ? `
### Add Missing BDD Scenarios
${missingBDD.map(item => `- Add BDD scenario for: **${item.function}** in ${item.file}`).join('\n')}
` : ''}

## 📈 Coverage Analysis
- **BDD Coverage**: ${Math.round(((bddScenarios.length - missingCode.length) / bddScenarios.length) * 100)}% (${bddScenarios.length - missingCode.length}/${bddScenarios.length})
- **Code Coverage**: ${Math.round(((codeFunctions.reduce((sum, file) => sum + file.functions.length, 0) - missingBDD.length) / codeFunctions.reduce((sum, file) => sum + file.functions.length, 0)) * 100)}% (${codeFunctions.reduce((sum, file) => sum + file.functions.length, 0) - missingBDD.length}/${codeFunctions.reduce((sum, file) => sum + file.functions.length, 0)})

---
*Generated on: ${new Date().toISOString()}*
`;

  return report;
}

/**
 * Generate BDD vs Test comparison report
 */
function generateBDDvsTestReport(comparison, bddScenarios, testScenarios) {
  const report = `
# 🔍 BDD vs Test Analysis Report

## 📊 Summary
- **BDD Scenarios Found**: ${bddScenarios.length}
- **Test Scenarios Found**: ${testScenarios.length}
- **Perfect Matches**: ${comparison.perfectMatches.length}
- **Step Mismatches**: ${comparison.stepMismatches.length}
- **Missing Tests**: ${comparison.missingTests.length}
- **Missing BDD**: ${comparison.missingBDD.length}

## ✅ Perfect Matches
${comparison.perfectMatches.length === 0 ? 'No perfect matches found' : comparison.perfectMatches.map(match => `
### ${match.bddScenario} ↔ ${match.testScenario}
- **Steps**: ${match.steps}
- **BDD Coverage**: ${match.bddCoveragePercent}%
- **Test Coverage**: ${match.testCoveragePercent}%
- **Status**: ✅ Perfect match
`).join('\n')}

## ⚠️ Step Mismatches
${comparison.stepMismatches.length === 0 ? 'No step mismatches found' : comparison.stepMismatches.map(mismatch => `
### ${mismatch.bddScenario} ↔ ${mismatch.testScenario}
- **BDD Steps**: ${mismatch.bddStepCount}
- **Test Steps**: ${mismatch.testStepCount}
- **BDD Coverage**: ${mismatch.bddCoveragePercent}%
- **Test Coverage**: ${mismatch.testCoveragePercent}%
- **Differences**:
${mismatch.differences.map(diff => `  - ${diff}`).join('\n')}
- **BDD Steps**:
${mismatch.bddSteps.map(step => `  - ${step}`).join('\n')}
- **Test Steps**:
${mismatch.testSteps.map(step => `  - ${step}`).join('\n')}
`).join('\n')}

## ❌ Missing Tests for BDD Scenarios
${comparison.missingTests.length === 0 ? '✅ All BDD scenarios have corresponding tests' : comparison.missingTests.map(item => `
### ${item.bddScenario}
- **BDD Steps**: ${item.bddStepCount}
- **Issue**: ${item.issue}
- **BDD Steps**:
${item.bddSteps.map(step => `  - ${step}`).join('\n')}
`).join('\n')}

## ❌ Missing BDD Scenarios for Tests
${comparison.missingBDD.length === 0 ? '✅ All test scenarios have corresponding BDD scenarios' : comparison.missingBDD.map(item => `
### ${item.testScenario}
- **Test File**: ${item.testFile}
- **Test Steps**: ${item.testStepCount}
- **Issue**: ${item.issue}
- **Test Steps**:
${item.testSteps.map(step => `  - ${step}`).join('\n')}
`).join('\n')}

## 📋 BDD Scenarios Analysis
${bddScenarios.map((scenario, index) => `
### ${index + 1}. ${scenario.name}
- **Steps**: ${scenario.stepCount}
- **Keywords**: ${extractKeywords(scenario.name).join(', ')}
- **Status**: ${comparison.missingTests.find(item => item.bddScenario === scenario.name) ? '❌ Missing Test' : comparison.stepMismatches.find(item => item.bddScenario === scenario.name) ? '⚠️ Step Mismatch' : '✅ Perfect Match'}
`).join('\n')}

## 🧪 Test Scenarios Analysis
${testScenarios.map((scenario, index) => `
### ${index + 1}. ${scenario.name}
- **File**: ${scenario.file}
- **Steps**: ${scenario.stepCount}
- **Keywords**: ${extractKeywords(scenario.name).join(', ')}
- **Status**: ${comparison.missingBDD.find(item => item.testScenario === scenario.name) ? '❌ Missing BDD' : comparison.stepMismatches.find(item => item.testScenario === scenario.name) ? '⚠️ Step Mismatch' : '✅ Perfect Match'}
`).join('\n')}

## 🎯 Recommendations
${comparison.missingTests.length > 0 ? `
### Add Missing Tests
${comparison.missingTests.map(item => `- Add test for: **${item.bddScenario}**`).join('\n')}
` : ''}

${comparison.missingBDD.length > 0 ? `
### Add Missing BDD Scenarios
${comparison.missingBDD.map(item => `- Add BDD scenario for: **${item.testScenario}**`).join('\n')}
` : ''}

${comparison.stepMismatches.length > 0 ? `
### Fix Step Mismatches
${comparison.stepMismatches.map(item => `- Fix steps for: **${item.bddScenario}** vs **${item.testScenario}**`).join('\n')}
` : ''}

## 📈 Coverage Analysis
- **BDD Coverage**: ${Math.round((comparison.perfectMatches.length / bddScenarios.length) * 100)}% (${comparison.perfectMatches.length}/${bddScenarios.length})
- **Test Coverage**: ${Math.round((comparison.perfectMatches.length / testScenarios.length) * 100)}% (${comparison.perfectMatches.length}/${testScenarios.length})
- **Step Accuracy**: ${Math.round(((comparison.perfectMatches.length + comparison.stepMismatches.length) / bddScenarios.length) * 100)}% (${comparison.perfectMatches.length + comparison.stepMismatches.length}/${bddScenarios.length})

---
*Generated on: ${new Date().toISOString()}*
`;

  return report;
}

/**
 * Compare BDD scenarios with jest-cucumber test scenarios
 */
function compareBDDvsTests(bddScenarios, testScenarios) {
  const comparison = {
    missingTests: [],
    missingBDD: [],
    stepMismatches: [],
    perfectMatches: []
  };
  
  // Check BDD scenarios against tests
  bddScenarios.forEach(bddScenario => {
    const matchingTest = testScenarios.find(test => 
      test.name.toLowerCase().includes(bddScenario.name.toLowerCase()) ||
      bddScenario.name.toLowerCase().includes(test.name.toLowerCase())
    );
    
    if (!matchingTest) {
      comparison.missingTests.push({
        bddScenario: bddScenario.name,
        bddSteps: bddScenario.steps,
        bddStepCount: bddScenario.stepCount,
        issue: 'No corresponding test found'
      });
    } else {
      // Compare steps with semantic matching
      const stepComparison = compareSteps(bddScenario.steps, matchingTest.steps);
      if (stepComparison.isMatch) {
        comparison.perfectMatches.push({
          bddScenario: bddScenario.name,
          testScenario: matchingTest.name,
          steps: bddScenario.steps.length,
          bddCoveragePercent: stepComparison.bddCoveragePercent,
          testCoveragePercent: stepComparison.testCoveragePercent
        });
      } else {
        comparison.stepMismatches.push({
          bddScenario: bddScenario.name,
          testScenario: matchingTest.name,
          bddSteps: bddScenario.steps,
          testSteps: matchingTest.steps,
          bddStepCount: bddScenario.stepCount,
          testStepCount: matchingTest.stepCount,
          differences: stepComparison.differences,
          bddCoveragePercent: stepComparison.bddCoveragePercent,
          testCoveragePercent: stepComparison.testCoveragePercent,
          bddCoverage: stepComparison.bddCoverage,
          testCoverage: stepComparison.testCoverage
        });
      }
    }
  });
  
  // Check tests against BDD scenarios
  testScenarios.forEach(testScenario => {
    const matchingBDD = bddScenarios.find(bdd => 
      bdd.name.toLowerCase().includes(testScenario.name.toLowerCase()) ||
      testScenario.name.toLowerCase().includes(bdd.name.toLowerCase())
    );
    
    if (!matchingBDD) {
      comparison.missingBDD.push({
        testScenario: testScenario.name,
        testFile: testScenario.file,
        testSteps: testScenario.steps,
        testStepCount: testScenario.stepCount,
        issue: 'No corresponding BDD scenario found'
      });
    }
  });
  
  return comparison;
}

/**
 * Compare steps between BDD and test scenarios with semantic matching
 */
function compareSteps(bddSteps, testSteps) {
  const differences = [];
  
  // Normalize steps for comparison
  const normalizeStep = (step) => {
    return step.toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove special characters
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();
  };
  
  // Check if all BDD steps are covered in test steps (semantic matching)
  const bddCoverage = bddSteps.map(bddStep => {
    const normalizedBdd = normalizeStep(bddStep);
    const matchingTest = testSteps.find(testStep => {
      const normalizedTest = normalizeStep(testStep);
      return normalizedTest.includes(normalizedBdd) || normalizedBdd.includes(normalizedTest);
    });
    
    return {
      bddStep,
      testStep: matchingTest || null,
      isCovered: !!matchingTest
    };
  });
  
  // Check if all test steps are covered in BDD steps (semantic matching)
  const testCoverage = testSteps.map(testStep => {
    const normalizedTest = normalizeStep(testStep);
    const matchingBdd = bddSteps.find(bddStep => {
      const normalizedBdd = normalizeStep(bddStep);
      return normalizedBdd.includes(normalizedTest) || normalizedTest.includes(normalizedBdd);
    });
    
    return {
      testStep,
      bddStep: matchingBdd || null,
      isCovered: !!matchingBdd
    };
  });
  
  // Calculate coverage percentages
  const bddCovered = bddCoverage.filter(item => item.isCovered).length;
  const testCovered = testCoverage.filter(item => item.isCovered).length;
  const bddCoveragePercent = Math.round((bddCovered / bddSteps.length) * 100);
  const testCoveragePercent = Math.round((testCovered / testSteps.length) * 100);
  
  // Determine if it's a good match (100% BDD coverage, 50%+ test coverage)
  const isGoodMatch = bddCoveragePercent >= 100 && testCoveragePercent >= 50;
  
  // Add differences for uncovered steps
  bddCoverage.forEach((item, index) => {
    if (!item.isCovered) {
      differences.push(`BDD Step ${index + 1} not covered: "${item.bddStep}"`);
    }
  });
  
  testCoverage.forEach((item, index) => {
    if (!item.isCovered) {
      differences.push(`Test Step ${index + 1} not covered: "${item.testStep}"`);
    }
  });
  
  return {
    isMatch: isGoodMatch,
    differences: differences,
    bddCoverage: bddCoverage,
    testCoverage: testCoverage,
    bddCoveragePercent: bddCoveragePercent,
    testCoveragePercent: testCoveragePercent
  };
}

/**
 * Main analysis function
 */
function analyzeBDDvsCode() {
  console.log('🔍 Starting BDD vs Test Analysis...\n');
  
  // 1. Parse BDD scenarios from feature files
  console.log('📋 Analyzing BDD feature files...');
  const bddFiles = glob.sync(`${CONFIG.bddPath}/**/*.feature`);
  let bddScenarios = [];
  
  bddFiles.forEach(file => {
    const scenarios = parseBDDFile(file);
    bddScenarios = bddScenarios.concat(scenarios);
    console.log(`  ✅ Found ${scenarios.length} scenarios in ${file}`);
  });
  
  // 2. Parse jest-cucumber test scenarios
  console.log('\n🧪 Analyzing jest-cucumber test files...');
  const jestCucumberFiles = glob.sync(`${CONFIG.jestCucumberPath}/**/*.spec.ts`);
  const testScenarios = parseJestCucumberFiles(`${CONFIG.jestCucumberPath}/**/*.spec.ts`);
  console.log(`  ✅ Found ${testScenarios.length} jest-cucumber scenarios in ${jestCucumberFiles.length} files`);
  
  // 3. Compare BDD vs Tests
  console.log('\n🔍 Comparing BDD scenarios with test scenarios...');
  const comparison = compareBDDvsTests(bddScenarios, testScenarios);
  
  // 4. Generate report
  console.log('\n📊 Generating analysis report...');
  const report = generateBDDvsTestReport(comparison, bddScenarios, testScenarios);
  
  // 5. Save report
  const reportPath = path.join(CONFIG.outputPath, 'bdd-test-analysis.md');
  fs.writeFileSync(reportPath, report);
  
  // 6. Display summary
  console.log('\n📈 Analysis Complete!');
  console.log(`  📋 BDD Scenarios: ${bddScenarios.length}`);
  console.log(`  🧪 Test Scenarios: ${testScenarios.length}`);
  console.log(`  ✅ Perfect Matches: ${comparison.perfectMatches.length}`);
  console.log(`  ⚠️  Step Mismatches: ${comparison.stepMismatches.length}`);
  console.log(`  ❌ Missing Tests: ${comparison.missingTests.length}`);
  console.log(`  ❌ Missing BDD: ${comparison.missingBDD.length}`);
  console.log(`  📄 Report saved to: ${reportPath}`);
  
  if (comparison.missingTests.length > 0) {
    console.log('\n⚠️  Missing Tests for BDD Scenarios:');
    comparison.missingTests.forEach(item => console.log(`  - ${item.bddScenario}`));
  }
  
  if (comparison.missingBDD.length > 0) {
    console.log('\n⚠️  Missing BDD Scenarios for Tests:');
    comparison.missingBDD.forEach(item => console.log(`  - ${item.testScenario}`));
  }
  
  if (comparison.stepMismatches.length > 0) {
    console.log('\n⚠️  Step Mismatches:');
    comparison.stepMismatches.forEach(item => console.log(`  - ${item.bddScenario} vs ${item.testScenario}`));
  }
  
  if (comparison.perfectMatches.length === bddScenarios.length && comparison.missingTests.length === 0) {
    console.log('\n🎉 Perfect! All BDD scenarios have matching tests with correct steps!');
  }
}

// Run the analysis
if (require.main === module) {
  analyzeBDDvsCode();
}

module.exports = {
  analyzeBDDvsCode,
  parseBDDFile,
  parseCodeFiles,
  findMissingCode,
  findMissingBDD
};
