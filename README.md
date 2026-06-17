# 🔒 Network Intrusion Detection System Using Machine Learning

A complete Machine Learning-based Network Intrusion Detection System (NIDS) developed using the CIC-IDS2017 dataset to identify malicious network traffic and classify connections as **Normal** or **Attack**.

---

## 📌 Project Information

**Project Title:** Network Intrusion Detection System Using Machine Learning
**Program:** BS Computer Science
**University:** University of Engineering & Technology (UET), Peshawar
**Author:** Hamza Khan

---

## 🎯 Project Objective

Cyberattacks continue to increase in both frequency and sophistication. Traditional rule-based security systems often struggle to detect new threats effectively.

This project leverages Machine Learning techniques to analyze network traffic patterns and automatically detect suspicious activities with high accuracy.

---

## 📊 Dataset

**Dataset:** CIC-IDS2017

### Dataset Highlights

* Over 2.5 Million Network Records
* 78 Network Traffic Features
* Realistic Attack Scenarios
* Modern Network Traffic Characteristics

### Attack Categories Included

* Brute Force Attacks
* DoS / DDoS Attacks
* Port Scanning
* Web-Based Attacks
* Botnet Activity
* Infiltration Attacks

---

## 🏆 Model Performance

| Model               | Accuracy | Precision | Recall | F1-Score |
| ------------------- | -------- | --------- | ------ | -------- |
| Logistic Regression | 96.10%   | 36.11%    | 19.12% | 0.2500   |
| Random Forest ⭐     | 99.25%   | 100.00%   | 77.94% | 0.8760   |
| SVM                 | 96.60%   | 50.00%    | 1.47%  | 0.0286   |

### Best Performing Model

**Random Forest Classifier**

* Accuracy: **99.25%**
* Precision: **100%**
* Recall: **77.94%**
* F1-Score: **0.8760**

---

## 🚀 Project Workflow

### Phase 1: Exploratory Data Analysis (EDA)

* Data Inspection
* Missing Value Analysis
* Histograms
* Boxplots
* Correlation Heatmaps
* Count Plots
* Scatter Plots
* Data Quality Assessment

### Phase 2: Feature Engineering

* Label Encoding
* One-Hot Encoding
* Standard Scaling
* Min-Max Scaling
* Robust Scaling
* Feature Creation
* Feature Selection

### Phase 3: Machine Learning Modeling

* Logistic Regression
* Support Vector Machine (SVM)
* Random Forest Classifier
* Hyperparameter Tuning
* Cross Validation
* Model Evaluation

---

## 🧠 Key Features

✅ Memory-Optimized Processing for Large Datasets

✅ Feature Selection using:

* Filter Methods
* Wrapper Methods
* Embedded Methods

✅ Hyperparameter Optimization using GridSearchCV

✅ Principal Component Analysis (PCA)

✅ Interactive GUI Dashboard using Tkinter

✅ Comprehensive Data Visualizations

✅ Professional Presentation Slides

---

## 📁 Project Structure

```text
NIDS_Complete_Project/
│
├── data/
├── notebooks/
│   └── NIDS_Complete_Project.ipynb
│
├── gui/
│   └── NIDS_GUI.py
│
├── reports/
├── visualizations/
├── models/
│
├── requirements.txt
├── README.md
└── .gitignore
```

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/HamzaCyberZ/NIDS_Complete_Project.git
cd NIDS_Complete_Project
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Environment

**Windows**

```bash
venv\Scripts\activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

## ▶️ Run Project

### Open Jupyter Notebook

```bash
jupyter notebook
```

Open:

```text
NIDS_Complete_Project.ipynb
```

### Launch GUI

```bash
python NIDS_GUI.py
```

---

## 📦 Requirements

```text
pandas>=1.5.0
numpy>=1.21.0
matplotlib>=3.5.0
seaborn>=0.12.0
scikit-learn>=1.3.0
jupyter>=1.0.0
Pillow>=9.0.0
```

---

## 💼 Business Impact

* 99.25% Detection Accuracy
* High Attack Detection Capability
* Reduced Manual Monitoring Effort
* Scalable for Large Network Environments
* Suitable for Security Research and Academic Use

---

## 🔮 Future Enhancements

* Deep Learning (LSTM / GRU)
* Real-Time Traffic Monitoring
* Kafka & Apache Spark Integration
* XGBoost and LightGBM Models
* SHAP Explainability
* Multi-Class Intrusion Detection

---

## 👨‍💻 Author

**Hamza Khan**
BS Computer Science
University of Engineering & Technology (UET), Peshawar

---

## 📄 License

This project is licensed under the MIT License.

