import os
import numpy as np
import librosa
import sounddevice as sd
import tensorflow as tf
# Try different import methods for Keras
try:
    from tensorflow.keras.models import load_model
except ImportError:
    try:
        from keras.models import load_model
    except ImportError:
        # Fallback to tf.keras
        load_model = tf.keras.models.load_model 
import requests
import asyncio
import threading
import time
import uuid
import platform
from datetime import datetime

# --- FIREBASE IMPORTS ---
import firebase_admin
from firebase_admin import credentials
from firebase_admin import db

# --- WINDOWS LOCATION IMPORT ---
try:
    from winsdk.windows.devices.geolocation import Geolocator
    LOCATION_AVAILABLE = True
except ImportError:
    print("⚠️ Windows location services not available. Using fallback location.")
    LOCATION_AVAILABLE = False
    Geolocator = None

# ================= CONFIGURATION =================
MODEL_PATH = 'van.h5'
SAMPLE_RATE = 22050
DURATION = 4
# Lower threshold for testing
CONFIDENCE_THRESHOLD = 0.20
FIREBASE_DB_URL = "https://vanrakshak-902a8-default-rtdb.firebaseio.com"
DEVICE_ID = str(uuid.uuid4())[:8]  # Unique device identifier
DEVICE_NAME = f"Vanrakshak-{platform.node()}"
HEARTBEAT_INTERVAL = 30  # seconds

# UrbanSound8K Class Labels
CLASSES = [
    'no_gunshot', 'no_gunshot', 'no_gunshot', 'dog_bark', 
    'gun_shot', 'no_gunshot', 'probable_gunshot', 'probable_gunshot', 
    'no_gunshot', 'no_gunshot'
]

# ================= FIREBASE SETUP =================
def initialize_firebase():
    """Initializes the connection to Firebase Realtime Database."""
    try:
        if not firebase_admin._apps:
            cred = credentials.Certificate("servicekey.json")
            firebase_admin.initialize_app(cred, {
                'databaseURL': FIREBASE_DB_URL
            })
            print("✅ Firebase Connected Successfully.")
            register_device()
    except Exception as e:
        print(f"❌ Firebase Error: {e}")
        print("Did you download serviceAccountKey.json from Firebase Console?")
        exit()

def register_device():
    """Register this device in Firebase."""
    try:
        device_ref = db.reference(f'devices/{DEVICE_ID}')
        device_data = {
            'name': DEVICE_NAME,
            'status': 'online',
            'last_seen': datetime.now().isoformat(),
            'platform': platform.system(),
            'version': '1.0.0',
            'confidence_threshold': CONFIDENCE_THRESHOLD
        }
        device_ref.set(device_data)
        print(f"📱 Device registered: {DEVICE_NAME} ({DEVICE_ID})")
    except Exception as e:
        print(f"❌ Device registration failed: {e}")

def send_heartbeat():
    """Send periodic heartbeat to show device is alive."""
    while True:
        try:
            device_ref = db.reference(f'devices/{DEVICE_ID}')
            device_ref.update({
                'last_seen': datetime.now().isoformat(),
                'status': 'online'
            })
            time.sleep(HEARTBEAT_INTERVAL)
        except Exception as e:
            print(f"❌ Heartbeat failed: {e}")
            time.sleep(HEARTBEAT_INTERVAL)

def push_alert_to_firebase(label, confidence, lat, lng, acc):
    """Pushes the alert data to Firebase with enhanced structure."""
    try:
        alerts_ref = db.reference('alerts')
        new_alert_ref = alerts_ref.push()
        
        alert_data = {
            'id': new_alert_ref.key,
            'device_id': DEVICE_ID,
            'device_name': DEVICE_NAME,
            'event_type': label,
            'confidence': float(confidence),
            'timestamp': datetime.now().isoformat(),
            'location': {
                'latitude': lat,
                'longitude': lng,
                'accuracy_meters': acc
            },
            'status': 'unresolved',
            'priority': 'high' if label == 'gun_shot' else 'medium'
        }
        
        new_alert_ref.set(alert_data)
        print(f"\n🚀 Alert sent to Firebase! ID: {new_alert_ref.key}")
        
    except Exception as e:
        print(f"\n❌ Failed to upload to Firebase: {e}")

# ================= LOCATION LOGIC =================
async def get_precise_location():
    """Get precise location using Windows Geolocation API."""
    if not LOCATION_AVAILABLE:
        # Return Mumbai coordinates as fallback
        return 19.0760, 72.8777, 50
    
    locator = Geolocator()
    try:
        position = await locator.get_geoposition_async()
        lat = position.coordinate.point.position.latitude
        lng = position.coordinate.point.position.longitude
        accuracy = position.coordinate.accuracy
        return lat, lng, accuracy
    except Exception as e:
        print(f"❌ Location Error: {e}")
        # Return Mumbai coordinates as fallback
        return 19.0760, 72.8777, 50

def get_location_sync():
    return asyncio.run(get_precise_location())

# ================= MODEL & AUDIO LOGIC =================
def load_prediction_model():
    """Load the trained gunshot detection model."""
    if not os.path.exists(MODEL_PATH):
        print(f"❌ ERROR: Model file '{MODEL_PATH}' not found!")
        exit()
    print("Loading model...")
    return load_model(MODEL_PATH)

def preprocess_audio(audio_buffer):
    """Preprocess audio for ML model prediction."""
    try:
        if np.max(np.abs(audio_buffer)) < 0.130:
            return None 
        audio_buffer = audio_buffer / np.max(np.abs(audio_buffer))
        audio_trimmed, _ = librosa.effects.trim(audio_buffer, top_db=20)
        if len(audio_trimmed) < 100: 
            audio_trimmed = audio_buffer
        spectrogram = librosa.feature.melspectrogram(y=audio_trimmed, sr=SAMPLE_RATE, n_mels=128)
        mels_mean = np.mean(spectrogram.T, axis=0)
        return mels_mean.reshape(1, -1)
    except:
        return None

# ================= MAIN LOOP =================
def main():
    initialize_firebase()
    model = load_prediction_model()
    
    # Start heartbeat in background thread
    heartbeat_thread = threading.Thread(target=send_heartbeat, daemon=True)
    heartbeat_thread.start()
    
    print(f"\n🎤 Vanrakshak Detection System Started")
    print(f"📱 Device: {DEVICE_NAME} ({DEVICE_ID})")
    print(f"🎯 TARGETS: 'gun_shot' & 'probable_gunshot'")
    print(f"⏱️ Listening... Press Ctrl+C to stop.\n")

    try:
        while True:
            print("Listening...", end="\r")
            
            # --- RECORDING ---
            audio_data = sd.rec(int(DURATION * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype='float32')
            sd.wait()
            audio_data = audio_data.flatten()
            
            # --- PROCESSING ---
            X = preprocess_audio(audio_data)
            
            if X is not None:
                preds = model.predict(X, verbose=0)
                class_id = np.argmax(preds)
                predicted_label = CLASSES[class_id]
                confidence = preds[0][class_id]
                
                # Clear line
                print(" " * 60, end="\r") 

                # Show what was detected (for debugging)
                print(f"🔍 Detected: {predicted_label:<16} (Confidence: {confidence:.1%})")

                # Check for Gunshot OR Probable Gunshot
                is_danger = predicted_label in ['gun_shot', 'probable_gunshot']
                
                if is_danger and confidence >= CONFIDENCE_THRESHOLD:
                    print(f"🚨 {predicted_label.upper()} DETECTED! [Conf: {confidence:.2%}]")
                    
                    # 1. Get Location (always succeeds with fallback)
                    print("📍 Fetching location...")
                    lat, lng, acc = get_location_sync()
                    
                    if not LOCATION_AVAILABLE:
                        print("⚠️ Using fallback location (Mumbai)")
                    else:
                        print(f"✅ Location: {lat}, {lng} (Acc: {acc}m)")
                    
                    # 2. Always push to Firebase
                    t = threading.Thread(
                        target=push_alert_to_firebase, 
                        args=(predicted_label, confidence, lat, lng, acc)
                    )
                    t.start()

                elif is_danger:
                    print(f"⚠️ {predicted_label} detected but confidence too low: {confidence:.1%} (need {CONFIDENCE_THRESHOLD:.0%})")
                elif confidence > 0.15:
                    print(f"🔊 Heard: {predicted_label:<16} ({confidence:.0%})")
            else:
                print("🔇 Audio too quiet or processing failed")

    except KeyboardInterrupt:
        print("\n🛑 Stopping Vanrakshak Detection System...")
        # Update device status to offline
        try:
            device_ref = db.reference(f'devices/{DEVICE_ID}')
            device_ref.update({
                'status': 'offline',
                'last_seen': datetime.now().isoformat()
            })
            print("✅ Device status updated to offline")
        except:
            pass

if __name__ == "__main__":
    main()