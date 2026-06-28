export const mlAlgorithms = [
  {
    id: 'linear-regression',
    title: 'Linear Regression',
    category: 'Regression / Supervised',
    description: 'Foundational algorithm for predicting numeric targets. Modeled relationship between inputs and continuous outputs using lease squares estimation.',
    mathFormula: 'Y = β₀ + β₁X₁ + β₂X₂ + ... + βₙXₙ + ε',
    complexity: 'O(p²n + p³)',
    useCase: 'Predicting continuous variables like housing prices, sales revenue, or yield predictions.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Supervised', 'Regression', 'Gradient Descent']
  },
  {
    id: 'logistic-regression',
    title: 'Logistic Regression',
    category: 'Classification / Supervised',
    description: 'Binary and multi-class classification algorithm utilizing the sigmoid function to map predictions to probability values between 0 and 1.',
    mathFormula: 'P(Y=1|X) = 1 / (1 + e^-(βᵀX))',
    complexity: 'O(pn)',
    useCase: 'Credit scoring, email spam detection, customer churn prediction, and clinical diagnostics.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Supervised', 'Classification', 'Sigmoid']
  },
  {
    id: 'decision-tree',
    title: 'Decision Tree',
    category: 'Classification & Regression',
    description: 'Non-parametric supervised model that splits data recursively based on Information Gain (Entropy) or Gini Impurity to form hierarchical rules.',
    mathFormula: 'Gini = 1 - ∑ (p_i)²',
    complexity: 'O(p * n log n)',
    useCase: 'Loan approval workflows, segmenting target marketing groups, and simple rule-based inference systems.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Tree-based', 'Gini Impurity', 'Recursion']
  },
  {
    id: 'random-forest',
    title: 'Random Forest',
    category: 'Ensemble Learning',
    description: 'Ensemble method utilizing bagging (Bootstrap Aggregation) and feature randomness to build a forest of uncorrelated decision trees, reducing overfitting.',
    mathFormula: 'ŷ = (1 / B) * ∑ T_b(x)',
    complexity: 'O(M * p * n log n)',
    useCase: 'Predictive maintenance, fraud detection, stock price predictions, and feature importance rankings.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Ensemble', 'Bagging', 'Bootstrapping']
  },
  {
    id: 'svm',
    title: 'Support Vector Machine (SVM)',
    category: 'Classification & Regression',
    description: 'Powerful model finding the optimal hyperplane that maximizes the margin between different classes in a high-dimensional feature space.',
    mathFormula: 'min (||w||² / 2) s.t. y_i(wᵀx_i + b) ≥ 1',
    complexity: 'O(n² to n³)',
    useCase: 'Text categorization, image recognition, bio-informatics, and outlier detection.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Kernel Trick', 'Optimization', 'Margin Maximizer']
  },
  {
    id: 'naive-bayes',
    title: 'Naive Bayes',
    category: 'Probabilistic Classification',
    description: 'Probabilistic classifier based on Bayes\' Theorem, assuming strong (naive) independence between features given the class label.',
    mathFormula: 'P(C|X) = [P(X|C) * P(C)] / P(X)',
    complexity: 'O(pn)',
    useCase: 'Spam filters, sentiment analysis, document classification, and real-time prediction.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Bayesian', 'Probability', 'NLP']
  },
  {
    id: 'knn',
    title: 'K-Nearest Neighbors (KNN)',
    category: 'Instance-Based learning',
    description: 'Simple, non-parametric classifier. Assigns labels to query points based on majority voting of their K closest neighbors in euclidean space.',
    mathFormula: 'd(p, q) = √[∑(p_i - q_i)²]',
    complexity: 'O(pn) - lazy learner',
    useCase: 'Recommender systems, searching similar images, and visual pattern matching.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Lazy-Learning', 'Euclidean Metric', 'Non-parametric']
  },
  {
    id: 'k-means',
    title: 'K-Means Clustering',
    category: 'Unsupervised Learning',
    description: 'Clustering technique partitions observations into K clusters. Iteratively computes centroids to minimize within-cluster sum of squares (WCSS).',
    mathFormula: 'J = ∑ ||x_i - μ_k||²',
    complexity: 'O(t * k * n * p)',
    useCase: 'Customer segmentation, image compression, semi-supervised learning initialization.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Unsupervised', 'Clustering', 'Centroids']
  },
  {
    id: 'pca',
    title: 'Principal Component Analysis (PCA)',
    category: 'Dimensionality Reduction',
    description: 'Unsupervised linear technique that transforms variables into principal components that maximize variance and minimize information loss.',
    mathFormula: 'Cov(X) = (1/n) * XᵀX',
    complexity: 'O(p²n + p³)',
    useCase: 'Data visualization, noise reduction, and pre-processing high-dimensional datasets for ML models.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Unsupervised', 'Linear Algebra', 'Covariance']
  },
  {
    id: 'neural-network',
    title: 'Neural Networks (MLP)',
    category: 'Deep Learning',
    description: 'Multi-Layer Perceptron containing input, hidden, and output layers. Employs backpropagation and activation functions to model complex relationships.',
    mathFormula: 'a^[l] = g^[l](W^[l] * a^[l-1] + b^[l])',
    complexity: 'O(epochs * p * n)',
    useCase: 'Speech recognition, computer vision, deep reinforcement learning, and advanced predictive analysis.',
    github: 'https://github.com/robinrobinlin-bit/Machine-Learning-Algorithms',
    demo: '#',
    tags: ['Deep Learning', 'Backpropagation', 'Perceptron']
  }
];

export const aiProjects = [
  {
    id: 'svm-teaching-site',
    title: 'SVM Interactive Teaching Website',
    description: 'A visual, interactive web application demonstrating SVM classifier decision boundaries. Users can plot points, choose different kernels (Linear, RBF, Polynomial), adjust margins, and watch the separator update in real-time.',
    tags: ['Vue 3', 'Chart.js', 'GSAP', 'Math.js'],
    github: 'https://github.com/robinrobinlin-bit/SVM-Interactive-Teaching',
    demo: 'https://robinrobinlin-bit.github.io/SVM-Interactive-Teaching/',
    extendedInfo: 'Built to demystify complex Support Vector Machine concepts. It utilizes custom optimization logic implemented in JavaScript to show how support vectors shape the boundary and how slack variables handle non-separable classes.'
  },
  {
    id: 'startups-profit',
    title: 'Kaggle 50 Startups Profit Prediction',
    description: 'Advanced predictive modeling analyzing research & development spending, administration costs, marketing budgets, and geographical states of 50 startups to forecast overall profit.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Seaborn'],
    github: 'https://github.com/robinrobinlin-bit/Kaggle-50-Startups-Prediction',
    demo: '#',
    extendedInfo: 'A structured machine learning pipeline involving detailed EDA, handling of categorical values via One-Hot Encoding, regression diagnostics (checking for multicollinearity using VIF), and applying multiple regression and Random Forest estimators.'
  },
  {
    id: 'multiple-regression-demo',
    title: 'Multiple Linear Regression Demo',
    description: 'An interactive analytical dashboard illustrating the mathematical mechanics of Ordinary Least Squares (OLS) regression. Visualizes multivariate regressions and partial derivatives.',
    tags: ['Streamlit', 'Plotly', 'Statsmodels', 'Numpy'],
    github: 'https://github.com/robinrobinlin-bit/Multiple-Regression-Demo',
    demo: '#',
    extendedInfo: 'This tool visualizes regression planes in 3D using Plotly, computes key statistics (R-squared, Adjusted R-squared, p-values), and graphs residuals, making it an excellent resource for educational and analytical purposes.'
  },
  {
    id: 'top-10-ml-infographics',
    title: 'Top 10 ML Algorithms Infographic Website',
    description: 'A beautifully-crafted educational platform explaining the top 10 machine learning algorithms with interactive charts, math breakdowns, visual simulations, and cheat sheets.',
    tags: ['Vue 3', 'Tailwind CSS', 'GSAP Animations', 'SVG Drawing'],
    github: 'https://github.com/robinrobinlin-bit/Top-10-ML-Algorithms-Infographics',
    demo: 'https://robinrobinlin-bit.github.io/Top-10-ML-Algorithms-Infographics/',
    extendedInfo: 'Designed to bridge the gap between technical formulas and visual intuition. Features highly responsive animations showing the steps of algorithms, such as centroid movement in K-Means or nodes expanding in a Decision Tree.'
  },
  {
    id: 'decision-tree-viz',
    title: 'Decision Tree Visualizer',
    description: 'Web dashboard that allows users to upload a CSV dataset, train a decision tree model on-the-fly, and inspect the recursive partitioning via a dynamic tree structure.',
    tags: ['Streamlit', 'Scikit-learn', 'Graphviz', 'Python'],
    github: 'https://github.com/robinrobinlin-bit/Decision-Tree-Visualizer',
    demo: '#',
    extendedInfo: 'Supports dynamic adjustment of tree hyperparameters (e.g., maximum depth, minimum samples per split, impurity criterion) with real-time visualization of the resulting splits and prediction metrics.'
  },
  {
    id: 'naive-bayes-classifier',
    title: 'Naive Bayes Text Classifier',
    description: 'A spam detector and sentiment analysis dashboard that processes custom text input and details exactly how prior and conditional probabilities are calculated.',
    tags: ['Python', 'NLTK', 'FastAPI', 'Vue 3'],
    github: 'https://github.com/robinrobinlin-bit/Naive-Bayes-Text-Classifier',
    demo: '#',
    extendedInfo: 'Includes a full text pre-processing pipeline (tokenization, stopword removal, stemming/lemmatization) and displays log-likelihoods to help the user debug how specific terms impact classification probability.'
  }
];

export const iotProject = {
  title: 'Smart Environmental Monitoring System',
  description: 'An end-to-end telemetry system utilizing an ESP32 micro-controller to capture atmospheric metrics (temperature, humidity), routing them to a central SQLite backend via RESTful FastAPI endpoints, presented in an interactive real-time dashboard.',
  architecture: [
    { step: '1. ESP32 Telemetry Sensor', detail: 'DHT11 sensor captures temperature and humidity. The ESP32 MCU reads signals, establishes a Wi-Fi connection, and compiles data in JSON.' },
    { step: '2. FastAPI Core Server', detail: 'Exposes HTTP POST endpoints to ingest sensor payloads, performing input validation, schema validation, and logging.' },
    { step: '3. Relational SQLite Database', detail: 'Stores data in structured columns (ID, timestamp, temperature, humidity), indexed on timestamp for fast query times.' },
    { step: '4. Sensor Dashboard Dashboard', detail: 'Real-time charting built with Chart.js querying historical data, calculating averages, and alerting on critical bounds.' }
  ],
  github: 'https://github.com/robinrobinlin-bit/ESP32-FastAPI-Telemetry',
  tech: ['ESP32', 'FastAPI', 'SQLite', 'C++', 'Python', 'Tailwind CSS']
};

export const whitePapers = [
  {
    title: 'Support Vector Machines (SVM) Technical Report',
    type: 'Technical Report',
    description: 'A rigorous mathematical exploration of SVM optimization. Details primal-dual formulations, Lagrange multipliers, Karush-Kuhn-Tucker (KKT) conditions, and kernel trick derivations.',
    readTime: '15 min read',
    github: 'https://github.com/robinrobinlin-bit/SVM-Technical-Report',
    demo: '#',
    tags: ['SVM', 'Optimization', 'LaTex']
  },
  {
    title: 'Linear & Multiple Regression Analysis White Paper',
    type: 'White Paper',
    description: 'Covers linear modeling best practices, addressing regression assumptions (homoscedasticity, normality, independence) and diagnosis (multicollinearity, Cook\'s distance, leverage).',
    readTime: '18 min read',
    github: 'https://github.com/robinrobinlin-bit/Regression-Analysis-Whitepaper',
    demo: '#',
    tags: ['Regression', 'Mathematical Diagnostics', 'Stats']
  },
  {
    title: 'Deep Dive: Top 10 Machine Learning Algorithms',
    type: 'Reference Guide',
    description: 'Comprehensive documentation compiling algorithms, mathematical underpinnings, computational complexities, and trade-offs in engineering practice.',
    readTime: '25 min read',
    github: 'https://github.com/robinrobinlin-bit/Top-10-ML-Algorithms-Guide',
    demo: '#',
    tags: ['Machine Learning', 'Big-O Analysis', 'Reference']
  },
  {
    title: 'ESP32 IoT Distributed Architecture Design',
    type: 'System Design Paper',
    description: 'Architecture guidelines for distributed IoT telemetry, highlighting power-saving modes (Deep Sleep), network retry strategies, and queueing models.',
    readTime: '12 min read',
    github: 'https://github.com/robinrobinlin-bit/ESP32-IoT-Architecture',
    demo: '#',
    tags: ['System Design', 'IoT', 'FastAPI']
  },
  {
    title: 'CRISP-DM Analytics Report: 50 Startups Prediction',
    type: 'Business Case Study',
    description: 'CRISP-DM framework implementation evaluating spending patterns and geographic factors of startups. Connects model statistics to concrete business strategy recommendations.',
    readTime: '10 min read',
    github: 'https://github.com/robinrobinlin-bit/50-Startups-CRISP-DM',
    demo: '#',
    tags: ['CRISP-DM', 'Business Intelligence', 'Data Science']
  }
];

export const skills = [
  { name: 'Python', percentage: 95 },
  { name: 'Machine Learning', percentage: 90 },
  { name: 'Scikit-learn', percentage: 90 },
  { name: 'Streamlit', percentage: 85 },
  { name: 'FastAPI', percentage: 80 },
  { name: 'SQLite', percentage: 80 },
  { name: 'ESP32', percentage: 75 },
  { name: 'GitHub', percentage: 85 },
  { name: 'Vue', percentage: 80 },
  { name: 'JavaScript', percentage: 75 }
];

export const timeline = [
  {
    year: '2001 - 2026',
    title: 'Senior Telecom Engineer',
    subtitle: 'Ericsson / Nokia / Cisco / Cloud IMS Systems',
    description: '25 years of extensive engineering experience. Specialized in routing, signaling (SIP/Diameter), Core Network engineering, Cloud IMS deployment, and service assurance for major global tier-1 telco operators.'
  },
  {
    year: '2025',
    title: 'Foundational Programming & Automation',
    subtitle: 'Python, Databases, APIs',
    description: 'Mastered Python for backend automation, web scraping, and database manipulation. Engineered system integration scripts, migrating core operational scripts to modular Python projects.'
  },
  {
    year: '2025 - 2026',
    title: 'Academic Machine Learning Deep Dive',
    subtitle: 'Algorithms, Stats, and Mathematical Formulations',
    description: 'Transitioned to AI engineering. Deeply analyzed statistical modeling, linear algebra, calculus, and machine learning architectures from regression to complex deep neural networks.'
  },
  {
    year: '2026',
    title: 'End-to-End AI & IoT Applications',
    subtitle: 'FastAPI, ESP32, Streamlit dashboards',
    description: 'Built multiple educational and production-ready applications. Developed interactive SVG training sites, SVM visualization dashboards, and deployed physical IoT sensors communicating with local databases.'
  },
  {
    year: 'Present',
    title: 'Robin AI Portfolio launch',
    subtitle: 'Full-stack AI Portfolio Site',
    description: 'Launching a comprehensive portfolio detailing code repositories, interactive Streamlit apps, system schematics, and rigorous white papers reflecting transition into modern AI development.'
  }
];
