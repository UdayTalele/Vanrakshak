> **Vanrakshak** (Sanskrit: वनरक्षक - "Forest Guardian") is an intelligent, real-time gunshot detection and alert system that combines machine learning, IoT architecture, and modern web technologies to provide automated security monitoring.


## 🎯 Project Overview

Vanrakshak is a distributed IoT-based security system that automatically detects gunshot sounds using deep learning and immediately alerts authorities with precise location data. The system operates independently across multiple devices while maintaining real-time synchronization through Firebase.

### Key Components:
- **AI Detection Engine**: TensorFlow-based audio classification
- **Real-time Dashboard**: React-based monitoring interface
- **Location Services**: GPS-enabled incident mapping
- **Cloud Synchronization**: Firebase real-time database
- **Multi-device Support**: Distributed IoT architecture

## 💡 Project Idea

### Problem Statement
Traditional security systems rely on human monitoring and manual alert systems, leading to:
- **Delayed Response Times**: Manual detection and reporting delays
- **Human Error**: Missed incidents due to attention lapses
- **Limited Coverage**: Single-point monitoring limitations
- **False Alarms**: Inability to distinguish between actual threats and noise

### Solution Approach
Vanrakshak addresses these challenges through:
- **Automated Detection**: AI-powered real-time audio analysis
- **Instant Alerts**: Immediate notification with location data
- **Distributed Monitoring**: Multiple detection points for comprehensive coverage
- **Intelligent Classification**: Machine learning-based threat identification

## 🏗️ Use Cases

### 🏢 **Corporate Security**
- **Office Buildings**: Perimeter and internal security monitoring
- **Industrial Facilities**: Factory and warehouse protection
- **Data Centers**: Critical infrastructure security

### 🏫 **Educational Institutions**
- **Schools & Universities**: Campus-wide safety monitoring
- **Libraries**: Public space security
- **Dormitories**: Student safety assurance

### 🏛️ **Public Spaces**
- **Government Buildings**: Administrative facility protection
- **Hospitals**: Healthcare facility security
- **Transportation Hubs**: Airport, railway, and bus station monitoring

### 🏘️ **Residential Areas**
- **Gated Communities**: Neighborhood security
- **Apartment Complexes**: Multi-unit building protection
- **Private Properties**: Home security enhancement

### 🌳 **Outdoor Environments**
- **Parks & Recreation Areas**: Public space monitoring
- **Parking Lots**: Vehicle area security
- **Construction Sites**: Temporary location protection

## ✨ Key Features

### 🤖 **AI-Powered Detection**
- **Real-time Audio Analysis**: Continuous 4-second audio sampling
- **Machine Learning Classification**: TensorFlow-based gunshot identification
- **Confidence Scoring**: Probabilistic threat assessment
- **Noise Filtering**: Environmental sound discrimination

### 📍 **Location Intelligence**
- **GPS Integration**: Precise incident location tracking
- **Interactive Mapping**: Real-time location visualization
- **Accuracy Reporting**: Location precision indicators
- **Fallback Coordinates**: Backup location services

### 🔄 **Real-time Synchronization**
- **Firebase Integration**: Cloud-based data synchronization
- **Multi-device Support**: Distributed sensor network
- **Live Updates**: Instant alert propagation
- **Offline Resilience**: Independent device operation

### 📊 **Monitoring Dashboard**
- **Live Alert Feed**: Real-time incident display
- **Interactive Maps**: Geographic incident visualization
- **Device Management**: Sensor status monitoring
- **Historical Data**: Alert history and analytics

### 🔧 **System Management**
- **Device Registration**: Automatic sensor enrollment
- **Health Monitoring**: System status tracking
- **Configuration Management**: Remote parameter adjustment
- **Alert Management**: Incident status updates

## 🔧 Technologies Used

### **Backend (Detection System)**
| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.12+ | Core detection engine |
| **TensorFlow** | 2.18.0 | Machine learning framework |
| **Librosa** | 0.10.1 | Audio processing and analysis |
| **NumPy** | 1.26.4 | Numerical computations |
| **SoundDevice** | 0.4.6 | Real-time audio capture |
| **Firebase Admin** | 6.2.0 | Cloud database integration |
| **WinSDK** | 1.0.0b10 | Windows location services |

### **Frontend (Dashboard)**
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2.0 | User interface framework |
| **Firebase SDK** | 10.7.1 | Real-time database client |
| **Leaflet** | 1.9.4 | Interactive mapping |
| **React-Leaflet** | 4.2.1 | React mapping components |

### **Infrastructure**
| Service | Purpose |
|---------|---------|
| **Firebase Realtime Database** | Cloud data synchronization |
| **OpenStreetMap** | Mapping and geolocation |
| **Windows Geolocation API** | GPS coordinate services |

### **Development Tools**
- **VS Code**: Primary development environment
- **Git**: Version control system
- **npm**: Package management
- **pip**: Python package management

## 🏛️ System Architecture

### **Distributed IoT Architecture**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Detection      │    │   Firebase      │    │   Dashboard     │
│  Device 1       │───▶│  Realtime DB    │◀───│   (React)       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
┌─────────────────┐           │                ┌─────────────────┐
│  Detection      │───────────┘                │   Mobile        │
│  Device 2       │                            │   Access        │
└─────────────────┘                            └─────────────────┘
```

### **Data Flow**
1. **Audio Capture**: Continuous microphone monitoring
2. **AI Processing**: Real-time gunshot classification
3. **Location Acquisition**: GPS coordinate retrieval
4. **Cloud Upload**: Firebase data synchronization
5. **Dashboard Update**: Real-time UI refresh
6. **Alert Distribution**: Multi-device notification

```

## ⚡ Advantages

### **🚀 Performance Benefits**
- **Real-time Processing**: Sub-second detection and alerting
- **High Accuracy**: Machine learning-based classification
- **Scalable Architecture**: Support for unlimited devices
- **Low Latency**: Direct cloud synchronization

### **💰 Cost Effectiveness**
- **Open Source**: No licensing fees
- **Cloud-based**: Minimal infrastructure requirements
- **Automated Operation**: Reduced human monitoring costs
- **Scalable Pricing**: Pay-as-you-grow model

### **🔒 Security & Reliability**
- **Distributed Design**: No single point of failure
- **Offline Capability**: Independent device operation
- **Data Encryption**: Secure cloud communication
- **Audit Trail**: Complete incident logging

### **🛠️ Operational Advantages**
- **Easy Deployment**: Minimal setup requirements
- **Remote Management**: Cloud-based configuration
- **Multi-platform Support**: Windows, Linux compatibility
- **Extensible Design**: Plugin architecture support

### **📊 Intelligence Features**
- **Pattern Recognition**: AI-powered threat identification
- **False Positive Reduction**: Advanced noise filtering
- **Confidence Scoring**: Probabilistic assessment
- **Historical Analytics**: Trend analysis capabilities

## 🚀 Quick Start

### **Prerequisites**
- Python 3.12 or higher
- Node.js 16+ and npm
- Firebase account
- Microphone-enabled device
- Internet connection

### **1-Minute Setup**
```bash
# Clone repository
git clone https://github.com/UdayTalele/Vanrakshak.git
cd vanrakshak

# Setup backend
pip install -r requirements.txt

# Setup frontend
cd vanrakshak
npm install

# Run detection system
python main.py

# Run dashboard (new terminal)
npm start
```

## 📦 Installation

### **Backend Setup**

1. **Create Virtual Environment**
   ```bash
   python -m venv vanrakshakvenv
   vanrakshakvenv\Scripts\activate  # Windows
   source vanrakshakvenv/bin/activate  # Linux/Mac
   ```

2. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

### **Frontend Setup**

1. **Install Node Dependencies**
   ```bash
   cd vanrakshak
   npm install
   ```


### **System Requirements**

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| **RAM** | 4GB | 8GB+ |
| **CPU** | Dual-core | Quad-core+ |
| **Storage** | 2GB | 5GB+ |
| **Network** | Broadband | High-speed |
| **Audio** | Built-in mic | External mic |

## 🔧 Configuration

### **Detection Parameters**
```python
# main.py configuration
CONFIDENCE_THRESHOLD = 0.60  # Detection sensitivity (0.1-0.9)
SAMPLE_RATE = 22050         # Audio sampling rate
DURATION = 4                # Audio window (seconds)
HEARTBEAT_INTERVAL = 30     # Status update frequency
```

### **Location Services**
- **Windows**: Enable location services in Privacy settings
- **Fallback**: System uses Mumbai coordinates if GPS unavailable
- **Accuracy**: Typical GPS accuracy 3-10 meters

## 📱 Usage

### **Starting the Detection System**
```bash
# Activate virtual environment
vanrakshakvenv\Scripts\activate

# Run detection engine
python main.py
```
