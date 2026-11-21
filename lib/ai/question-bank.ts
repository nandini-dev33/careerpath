import type { Difficulty, Question } from '@/lib/types'

type BankQuestion = Omit<Question, 'id' | 'topic'> & { difficulty: Difficulty }

export const AI_TOPICS = [
  'Python',
  'JavaScript',
  'SQL',
  'Machine Learning',
  'Statistics',
  'Cybersecurity',
  'Cloud & DevOps',
  'UI/UX Design',
] as const

export type AiTopic = (typeof AI_TOPICS)[number]

export const questionBank: Record<AiTopic, BankQuestion[]> = {
  Python: [
    { difficulty: 'Easy', question: 'What is the output of `len([1, 2, 3, 4])`?', options: ['3', '4', '5', 'Error'], answer: 1, explanation: 'len() returns the number of items in the list, which is 4.' },
    { difficulty: 'Easy', question: 'Which keyword defines a function in Python?', options: ['func', 'def', 'function', 'lambda'], answer: 1, explanation: 'Named functions are defined with `def`; `lambda` creates anonymous single-expression functions.' },
    { difficulty: 'Medium', question: 'What does `[x * 2 for x in range(3)]` evaluate to?', options: ['[0, 2, 4]', '[2, 4, 6]', '[0, 1, 2]', '[1, 2, 3]'], answer: 0, explanation: 'range(3) yields 0, 1, 2 and each is doubled, giving [0, 2, 4].' },
    { difficulty: 'Medium', question: 'Which data type is immutable?', options: ['list', 'dict', 'set', 'tuple'], answer: 3, explanation: 'Tuples cannot be changed after creation, which also makes them hashable.' },
    { difficulty: 'Hard', question: 'What problem does a mutable default argument like `def f(a=[])` cause?', options: ['SyntaxError', 'The list is shared across calls', 'It is always None', 'It is copied each call'], answer: 1, explanation: 'Default values are evaluated once at definition time, so the same list persists between calls.' },
    { difficulty: 'Hard', question: 'What does the `yield` keyword create?', options: ['A class', 'A generator', 'A decorator', 'A thread'], answer: 1, explanation: 'A function containing yield returns a generator that lazily produces values on iteration.' },
  ],
  JavaScript: [
    { difficulty: 'Easy', question: 'Which method adds an item to the end of an array?', options: ['shift()', 'push()', 'pop()', 'unshift()'], answer: 1, explanation: 'push() appends to the end; unshift() adds to the start.' },
    { difficulty: 'Easy', question: 'Which operator checks both value and type equality?', options: ['==', '===', '=', '!='], answer: 1, explanation: 'Strict equality (===) does not perform type coercion.' },
    { difficulty: 'Medium', question: 'What does `Promise.all` do if one promise rejects?', options: ['Ignores it', 'Rejects immediately', 'Retries it', 'Resolves with undefined'], answer: 1, explanation: 'Promise.all rejects as soon as any input promise rejects.' },
    { difficulty: 'Medium', question: 'What is a closure?', options: ['A closed browser tab', 'A function with access to its outer scope', 'A sealed object', 'An ended loop'], answer: 1, explanation: 'A closure is a function that remembers variables from the scope where it was created.' },
    { difficulty: 'Hard', question: 'In the event loop, which runs first after the current task?', options: ['setTimeout callbacks', 'Microtasks (Promises)', 'requestAnimationFrame', 'I/O callbacks'], answer: 1, explanation: 'The microtask queue is drained before the next macrotask such as a setTimeout callback.' },
    { difficulty: 'Hard', question: 'What does `Object.freeze` NOT do?', options: ['Prevent adding props', 'Prevent changing props', 'Deep-freeze nested objects', 'Prevent deleting props'], answer: 2, explanation: 'Object.freeze is shallow; nested objects remain mutable.' },
  ],
  SQL: [
    { difficulty: 'Easy', question: 'Which statement retrieves data from a table?', options: ['GET', 'SELECT', 'FETCH', 'READ'], answer: 1, explanation: 'SELECT queries rows and columns from tables.' },
    { difficulty: 'Easy', question: 'Which keyword sorts query results?', options: ['SORT BY', 'ORDER BY', 'GROUP BY', 'ARRANGE'], answer: 1, explanation: 'ORDER BY sorts results ascending (ASC) or descending (DESC).' },
    { difficulty: 'Medium', question: 'What does COUNT(*) count?', options: ['Non-null values', 'All rows', 'Distinct values', 'Columns'], answer: 1, explanation: 'COUNT(*) counts every row, including those with NULLs.' },
    { difficulty: 'Medium', question: 'A PRIMARY KEY must be:', options: ['Nullable', 'Unique and not null', 'A string', 'Indexed manually'], answer: 1, explanation: 'Primary keys uniquely identify rows and cannot contain NULL.' },
    { difficulty: 'Hard', question: 'Which function assigns a rank without gaps after ties?', options: ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()', 'NTILE()'], answer: 1, explanation: 'DENSE_RANK gives consecutive ranks after ties, unlike RANK which leaves gaps.' },
    { difficulty: 'Hard', question: 'Which isolation level prevents dirty reads but allows non-repeatable reads?', options: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'], answer: 1, explanation: 'Read Committed only shows committed data, but values can change between reads.' },
  ],
  'Machine Learning': [
    { difficulty: 'Easy', question: 'Training with labeled examples is called:', options: ['Unsupervised learning', 'Supervised learning', 'Reinforcement learning', 'Self-play'], answer: 1, explanation: 'Supervised learning uses input-output pairs to learn a mapping.' },
    { difficulty: 'Easy', question: 'K-Means is an example of:', options: ['Classification', 'Clustering', 'Regression', 'Ranking'], answer: 1, explanation: 'K-Means groups unlabeled data into k clusters.' },
    { difficulty: 'Medium', question: 'What is the purpose of a validation set?', options: ['Final scoring', 'Tuning hyperparameters', 'Training weights', 'Data cleaning'], answer: 1, explanation: 'Validation data guides model selection and hyperparameter tuning without touching the test set.' },
    { difficulty: 'Medium', question: 'L2 regularization adds which penalty to the loss?', options: ['Sum of absolute weights', 'Sum of squared weights', 'Number of features', 'Learning rate'], answer: 1, explanation: 'L2 (Ridge) penalizes squared weights, shrinking them toward zero.' },
    { difficulty: 'Hard', question: 'The vanishing gradient problem is most common with which activation?', options: ['ReLU', 'Sigmoid', 'Leaky ReLU', 'GELU'], answer: 1, explanation: 'Sigmoid saturates at extremes, producing tiny gradients in deep networks.' },
    { difficulty: 'Hard', question: 'What does the attention mechanism in transformers compute?', options: ['Pixel averages', 'Weighted relevance between tokens', 'Tree splits', 'Cluster centroids'], answer: 1, explanation: 'Attention scores how much each token should attend to others and mixes their representations.' },
  ],
  Statistics: [
    { difficulty: 'Easy', question: 'The most frequent value in a dataset is the:', options: ['Mean', 'Median', 'Mode', 'Range'], answer: 2, explanation: 'Mode is the value that appears most often.' },
    { difficulty: 'Easy', question: 'Standard deviation measures:', options: ['Central value', 'Spread of data', 'Sample size', 'Skewness only'], answer: 1, explanation: 'It quantifies how far values typically lie from the mean.' },
    { difficulty: 'Medium', question: 'Correlation of -0.9 indicates:', options: ['No relationship', 'Strong negative relationship', 'Weak positive', 'Causation'], answer: 1, explanation: 'Values near -1 indicate a strong inverse linear relationship; correlation never proves causation.' },
    { difficulty: 'Medium', question: 'In a normal distribution, about what % of data falls within 1 SD of the mean?', options: ['50%', '68%', '95%', '99.7%'], answer: 1, explanation: 'The 68-95-99.7 rule: ~68% lies within one standard deviation.' },
    { difficulty: 'Hard', question: 'A Type I error is:', options: ['Failing to reject a false null', 'Rejecting a true null', 'A sampling bias', 'A measurement error'], answer: 1, explanation: 'Type I error is a false positive: rejecting the null when it is actually true.' },
    { difficulty: 'Hard', question: 'The Central Limit Theorem states the sampling distribution of the mean approaches:', options: ['Uniform', 'Normal', 'Exponential', 'Binomial'], answer: 1, explanation: 'With large enough samples, sample means are approximately normally distributed regardless of population shape.' },
  ],
  Cybersecurity: [
    { difficulty: 'Easy', question: 'Which is the strongest password?', options: ['password123', 'Qwerty!', 'T7#mL9!vQ2@x', 'john1999'], answer: 2, explanation: 'Long, random passwords with mixed character types resist brute-force and dictionary attacks.' },
    { difficulty: 'Easy', question: 'What does 2FA add to login security?', options: ['A longer password', 'A second verification factor', 'Encryption at rest', 'A firewall'], answer: 1, explanation: 'Two-factor authentication requires something you have or are, in addition to your password.' },
    { difficulty: 'Medium', question: 'Which attack floods a server with traffic to make it unavailable?', options: ['Phishing', 'DDoS', 'SQL injection', 'Keylogging'], answer: 1, explanation: 'Distributed Denial of Service overwhelms resources using many sources.' },
    { difficulty: 'Medium', question: 'Salting passwords before hashing prevents:', options: ['Phishing', 'Rainbow table attacks', 'DDoS', 'XSS'], answer: 1, explanation: 'A unique salt makes precomputed hash tables useless.' },
    { difficulty: 'Hard', question: 'Which HTTP header helps prevent clickjacking?', options: ['X-Frame-Options', 'Content-Type', 'Cache-Control', 'Accept'], answer: 0, explanation: 'X-Frame-Options (or CSP frame-ancestors) controls whether a page may be framed.' },
    { difficulty: 'Hard', question: 'In asymmetric encryption, data encrypted with a public key is decrypted with:', options: ['The same public key', 'The private key', 'A session token', 'A hash'], answer: 1, explanation: 'Only the matching private key can decrypt data encrypted with the public key.' },
  ],
  'Cloud & DevOps': [
    { difficulty: 'Easy', question: 'Gmail is an example of which cloud model?', options: ['IaaS', 'PaaS', 'SaaS', 'On-premise'], answer: 2, explanation: 'Software as a Service delivers complete applications over the internet.' },
    { difficulty: 'Easy', question: 'What does CI stand for in CI/CD?', options: ['Cloud Integration', 'Continuous Integration', 'Code Inspection', 'Container Instance'], answer: 1, explanation: 'Continuous Integration merges and tests code changes frequently and automatically.' },
    { difficulty: 'Medium', question: 'Horizontal scaling means:', options: ['Bigger machines', 'More machines', 'Faster disks', 'More RAM'], answer: 1, explanation: 'Scaling out adds more instances; scaling up makes a single instance bigger.' },
    { difficulty: 'Medium', question: 'A Kubernetes Service is used to:', options: ['Build images', 'Expose pods with a stable network endpoint', 'Store secrets', 'Run cron jobs'], answer: 1, explanation: 'Services give a stable IP/DNS name and load-balance across matching pods.' },
    { difficulty: 'Hard', question: 'Blue-green deployment primarily enables:', options: ['Lower costs', 'Zero-downtime releases with fast rollback', 'Automatic scaling', 'Code linting'], answer: 1, explanation: 'Traffic switches between two identical environments, allowing instant rollback.' },
    { difficulty: 'Hard', question: 'Terraform state is used to:', options: ['Store source code', 'Map config to real resources', 'Cache Docker layers', 'Hold logs'], answer: 1, explanation: 'State tracks which real infrastructure corresponds to each resource in configuration.' },
  ],
  'UI/UX Design': [
    { difficulty: 'Easy', question: 'Whitespace in design primarily helps with:', options: ['Loading speed', 'Readability and focus', 'SEO', 'Security'], answer: 1, explanation: 'Whitespace separates content, reduces clutter and guides attention.' },
    { difficulty: 'Easy', question: 'A clickable prototype is mainly used for:', options: ['Final development', 'Testing interactions with users', 'Writing code', 'Hosting'], answer: 1, explanation: 'Prototypes let teams validate flows before investing in development.' },
    { difficulty: 'Medium', question: "Fitts's Law relates target acquisition time to:", options: ['Color and font', 'Distance and size of target', 'Number of pages', 'Animation speed'], answer: 1, explanation: 'Larger, closer targets are faster and easier to hit.' },
    { difficulty: 'Medium', question: 'Which research method best measures task success rates?', options: ['Card sorting', 'Usability testing', 'Surveys', 'Competitive analysis'], answer: 1, explanation: 'Observing users completing tasks reveals success rates and friction points.' },
    { difficulty: 'Hard', question: 'Design tokens are best described as:', options: ['Login tokens', 'Named variables for design decisions', 'Image assets', 'User personas'], answer: 1, explanation: 'Tokens store values like colors and spacing so they stay consistent across platforms.' },
    { difficulty: 'Hard', question: 'Which WCAG principle covers keyboard navigability?', options: ['Perceivable', 'Operable', 'Understandable', 'Robust'], answer: 1, explanation: 'Operable requires that all functionality is available from a keyboard.' },
  ],
}
