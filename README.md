# 🛡️ Vanrakshak - AI-Powered Gunshot Detection System

[![Python](https://img.shields.io/badge/Python-3.12-blue.svg)](https://python.org)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB.svg)](https://reactjs.org)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.18.0-FF6F00.svg)](https://tensorflow.org)
[![Firebase](https://img.shields.io/badge/Firebase-Realtime%20DB-FFCA28.svg)](https://firebase.google.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Vanrakshak** (Sanskrit: वनरक्षक - "Forest Guardian") is an intelligent, real-time gunshot detection and alert system that combines machine learning, IoT architecture, and modern web technologies to provide automated security monitoring.

## 📋 Table of Contents

- [🎯 Project Overview](#-project-overview)
- [💡 Project Idea](#-project-idea)
- [🏗️ Use Cases](#️-use-cases)
- [✨ Key Features](#-key-features)
- [🔧 Technologies Used](#-technologies-used)
- [🏛️ System Architecture](#️-system-architecture)
- [⚡ Advantages](#-advantages)
- [🚀 Quick Start](#-quick-start)
- [📦 Installation](#-installation)
- [🔧 Configuration](#-configuration)
- [📱 Usage](#-usage)
- [🗺️ Dashboard Features](#️-dashboard-features)
- [🔬 Technical Details](#-technical-details)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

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

### **Firebase Database Structure**
```json
{
  "alerts": {
    "alert_id": {
      "device_id": "abc123",
      "device_name": "Vanrakshak-Building1",
      "event_type": "gun_shot",
      "confidence": 0.93,
      "timestamp": "2024-01-10T18:30:00Z",
      "location": {
        "latitude": 19.0760,
        "longitude": 72.8777,
        "accuracy_meters": 10
      },
      "status": "unresolved",
      "priority": "high"
    }
  },
  "devices": {
    "device_id": {
      "name": "Vanrakshak-Building1",
      "status": "online",
      "last_seen": "2024-01-10T18:30:00Z",
      "platform": "Windows",
      "confidence_threshold": 0.6
    }
  }
}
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
git clone https://github.com/yourusername/vanrakshak.git
cd vanrakshak

# Setup backend
pip install -r requirements.txt
# Add your servicekey.json file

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

3. **Firebase Configuration**
   - Create Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Realtime Database
   - Download service account key as `servicekey.json`
   - Place in project root directory

### **Frontend Setup**

1. **Install Node Dependencies**
   ```bash
   cd vanrakshak
   npm install
   ```

2. **Configure Firebase**
   - Update Firebase config in `src/App.js`
   - Ensure database URL matches your project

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

### **Firebase Settings**
```python
# Update with your Firebase project
FIREBASE_DB_URL = "https://your-project-default-rtdb.firebaseio.com"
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

**Expected Output:**
```
✅ Firebase Connected Successfully.
📱 Device registered: Vanrakshak-YourPC (abc12345)
🎤 Vanrakshak Detection System Started
🎯 TARGETS: 'gun_shot' & 'probable_gunshot'
⏱️ Listening... Press Ctrl+C to stop.

🔍 Detected: no_gunshot       (Confidence: 45.2%)
🚨 GUN_SHOT DETECTED! [Conf: 93.04%]
📍 Fetching location...
✅ Location: 19.9655, 73.7654 (Acc: 132.0m)
🚀 Alert sent to Firebase! ID: -Oictu98wKnTm2tuzG8w
```

### **Accessing the Dashboard**
```bash
# Start React development server
npm start
```
- **URL**: http://localhost:3000
- **Features**: Real-time alerts, interactive maps, device status
- **Mobile**: Responsive design for all screen sizes

### **Testing the System**
1. **Audio Test**: Play gunshot sounds from mobile device
2. **Volume**: Ensure adequate audio levels
3. **Distance**: Position audio source near microphone
4. **Verification**: Check dashboard for real-time updates

## 🗺️ Dashboard Features

### **📊 Statistics Overview**
- **Total Alerts**: Cumulative incident count
- **Active Devices**: Online detection systems
- **Unresolved Alerts**: Pending incidents

### **🗺️ Interactive Map**
- **Real-time Markers**: Live incident locations
- **Color Coding**: Red (gunshot), Yellow (probable)
- **Popup Details**: Incident information on click
- **Auto-centering**: Focus on latest alerts

### **📋 Alert Management**
- **Live Feed**: Real-time alert stream
- **Status Updates**: Mark incidents as resolved
- **Filtering**: Sort by priority, time, device
- **Export**: Download incident reports

### **📱 Device Monitoring**
- **Status Indicators**: Online/offline status
- **Last Seen**: Connection timestamps
- **Platform Info**: Device specifications
- **Configuration**: Remote parameter adjustment

## 🔬 Technical Details

### **Machine Learning Model**
- **Architecture**: Convolutional Neural Network
- **Training Data**: UrbanSound8K dataset
- **Features**: Mel-frequency spectrograms
- **Classes**: 10 audio categories including gunshots
- **Accuracy**: ~85% on test data

### **Audio Processing Pipeline**
1. **Capture**: 4-second audio windows at 22.05kHz
2. **Preprocessing**: Normalization and noise reduction
3. **Feature Extraction**: Mel-spectrogram generation
4. **Classification**: CNN-based prediction
5. **Post-processing**: Confidence thresholding

### **Real-time Architecture**
- **Firebase Listeners**: Automatic data synchronization
- **WebSocket Alternative**: Real-time updates without polling
- **Offline Support**: Local caching and sync on reconnection
- **Scalability**: Horizontal scaling support

### **Security Considerations**
- **Data Encryption**: TLS/SSL for all communications
- **Access Control**: Firebase security rules
- **Privacy**: Local audio processing, no cloud storage
- **Audit Logging**: Complete activity tracking

## 🤝 Contributing

We welcome contributions to improve Vanrakshak! Here's how you can help:

### **Development Setup**
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### **Areas for Contribution**
- **Model Improvement**: Better gunshot detection algorithms
- **UI/UX Enhancement**: Dashboard design improvements
- **Platform Support**: Linux/Mac compatibility
- **Documentation**: Tutorials and guides
- **Testing**: Unit tests and integration tests

### **Code Standards**
- **Python**: Follow PEP 8 style guidelines
- **JavaScript**: Use ESLint configuration
- **Documentation**: Comprehensive code comments
- **Testing**: Include unit tests for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### **MIT License Summary**
- ✅ Commercial use allowed
- ✅ Modification allowed
- ✅ Distribution allowed
- ✅ Private use allowed
- ❌ No warranty provided
- ❌ No liability assumed

---

## 🙏 Acknowledgments

- **TensorFlow Team**: Machine learning framework
- **Firebase Team**: Real-time database services
- **OpenStreetMap**: Mapping data and services
- **React Community**: Frontend framework and ecosystem
- **UrbanSound8K**: Audio dataset for model training

## 📞 Support & Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/vanrakshak/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/vanrakshak/discussions)
- **Email**: support@vanrakshak.com
- **Documentation**: [Wiki](https://github.com/yourusername/vanrakshak/wiki)

---

<div align="center">

**🛡️ Vanrakshak - Protecting Communities Through AI 🛡️**

*Made with ❤️ for a safer world*

[![GitHub stars](https://img.shields.io/github/stars/yourusername/vanrakshak?style=social)](https://github.com/yourusername/vanrakshak/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/vanrakshak?style=social)](https://github.com/yourusername/vanrakshak/network)

</div>