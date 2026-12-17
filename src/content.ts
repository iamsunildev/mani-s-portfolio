export const email = 's.manibharathi1920@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/mani-bharathis/'

export const projects = [
  {
    id: 'payments',
    title: 'Payments & subscriptions',
    summary: '120+ payment scenarios across four gateways, from checkout to renewal.',
    tags: ['Stripe', 'Cashfree', 'Razorpay', 'CC Avenue'],
    intro: 'A learner who pays for a course expects access right away. I tested the transaction and the subscription together, including what happens when a payment fails or is refunded.',
    checks: [
      ['Checkout', 'I covered successful and failed transactions across all four payment gateways.'],
      ['Subscription changes', 'I tested refunds and renewals to check how each payment outcome affected the subscription.'],
      ['Production checks', 'I reviewed payment logs to trace data mismatches and integration issues back to their source.'],
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile & cross-browser',
    summary: '300+ scenarios covering iOS, Android, and web browsers.',
    tags: ['iOS', 'Android', 'Cross-browser', 'Regression'],
    intro: 'Learners use Whizlabs on different screens and devices. I checked whether the same actions worked consistently across the mobile apps and the web.',
    checks: [
      ['Device coverage', 'I ran functional and compatibility checks on iOS and Android alongside cross-browser scenarios.'],
      ['Issue reporting', 'I documented reproduction steps in Jira so developers could follow the same path and investigate unexpected behavior.'],
      ['Fix verification', 'I retested fixes and ran regression checks on related features before release.'],
    ],
  },
  {
    id: 'ai',
    title: 'AI feature validation',
    summary: 'Checking AI-generated explanations for accuracy, logic, and consistency.',
    tags: ['LLM testing', 'Exploratory testing', 'UI validation'],
    intro: 'A plausible explanation can still teach a learner the wrong thing. I checked the reasoning behind AI responses as well as how the app displayed them.',
    checks: [
      ['Accuracy', 'I reviewed generated explanations for factual errors and gaps in the reasoning.'],
      ['Consistency', 'I compared responses across repeated checks to spot contradictions in the output.'],
      ['Display logic', 'I verified when and where an explanation appeared in the interface.'],
    ],
  },
] as const

export const skills = [
  { icon: 'testing', title: 'Manual testing', items: ['Functional testing', 'Regression testing', 'Integration testing', 'End-to-end testing', 'Exploratory testing', 'Smoke & sanity testing', 'UAT', 'Negative testing', 'Boundary value analysis'] },
  { icon: 'tools', title: 'Tools & workflow', items: ['Postman', 'Jira', 'MySQL', 'CI/CD', 'Agile', 'API testing', 'Root cause analysis'] },
  { icon: 'mobile', title: 'Mobile, web & AI', items: ['iOS', 'Android', 'Cross-browser testing', 'Payment gateways', 'LLM output validation', 'AI explanation review'] },
  { icon: 'docs', title: 'Test documentation', items: ['Requirement analysis', 'Test plans', 'Test scenarios', 'Test cases', 'Traceability matrices', 'Bug reports', 'Test execution reports'] },
] as const
