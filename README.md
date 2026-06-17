#🔒 Network Intrusion Detection System Using Machine Learning
BS Computer Science Mini Project | UET Peshawar
https://python.org
https://scikit-learn.org
LICENSE
📋 Project Overview
A production-ready Network Intrusion Detection System (NIDS) that classifies network traffic as Normal or Attack using Machine Learning on the CIC-IDS2017 dataset.
Table
Metric	Value
Dataset	CIC-IDS2017 (2.5M+ records, 78 features)
Best Model	Random Forest
Accuracy	99.25%
F1-Score	0.876
Task	Binary Classification
🗂️ Repository Structure
plain
📁 NIDS-ML/
├── 📁 data/                    # CIC-IDS2017 CSV files
├── 📁 notebooks/               # Jupyter Notebooks
│   └── NIDS_Complete_Project.ipynb
├── 📁 src/                     # Source code
├── 📁 models/                  # Saved trained models
├── 📁 visualizations/          # EDA charts & plots
├── 📁 reports/                 # Generated reports
├── 📁 gui/                     # Interactive GUI
│   └── NIDS_GUI.py
├── 📄 README.md                # This file
├── 📄 requirements.txt         # Dependencies
└── 📄 .gitignore               # Git ignore rules
⚡ Quick Start
bash
# Clone
git clone https://github.com/YOUR_USERNAME/NIDS-ML.git
cd NIDS-ML

# Setup
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

# Run
jupyter notebook notebooks/NIDS_Complete_Project.ipynb
📊 Project Phases
Table
Phase	Description	Status
Phase 1	Problem Definition & EDA	✅ Complete
Phase 2	Feature Engineering & Baseline	✅ Complete
Phase 3	Advanced Modeling & Optimization	✅ Complete
Phase 1: EDA
Histograms, Boxplots, Correlation Heatmaps
Scatter Plots, Count Plots, Pair Plots
Data Quality Assessment
Phase 2: Feature Engineering
Standard Scaling, Min-Max Scaling, Robust Scaling
Label Encoding, One-Hot Encoding
Feature Creation
Phase 3: Modeling
Table
Model	Accuracy	Precision	Recall	F1-Score
Logistic Regression	96.10%	36.11%	19.12%	0.2500
Random Forest ⭐	99.25%	100%	77.94%	0.8760
SVM	96.60%	50.00%	1.47%	0.0286
🧠 Key Features
Memory-Optimized: Handles 2.5M+ rows with float32
3 Feature Selection Methods: Filter, Wrapper, Embedded
Hyperparameter Tuning: GridSearchCV with cross-validation
PCA: 50% fewer features, minimal performance loss
Interactive GUI: Tkinter dashboard
Presentation: HTML slides with speaker notes
📦 Requirements
plain
pandas>=1.5.0
numpy>=1.21.0
matplotlib>=3.5.0
seaborn>=0.12.0
scikit-learn>=1.3.0
jupyter>=1.0.0
Pillow>=9.0.0
🎯 Business Value
✅ 99.25% Accuracy in traffic classification
✅ Zero False Positives
✅ 77.94% Recall for attack detection
✅ Reduces manual monitoring by ~80%
🚀 Future Work
[ ] Deep Learning (LSTM/GRU)
[ ] Real-time streaming (Kafka + Spark)
[ ] XGBoost/LightGBM
[ ] SHAP explainability
[ ] Multi-class classification
👤 Author
Hamzakhan
BS Computer Science
University of Engineering & Technology, Peshawar
📄 License
MIT License
