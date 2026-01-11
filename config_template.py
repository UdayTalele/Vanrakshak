# Vanrakshak Configuration File
# Copy this file and rename to 'config.py' to customize settings

# Firebase Configuration
FIREBASE_DB_URL = "https://vanrakshak-4b994-default-rtdb.firebaseio.com"
SERVICE_KEY_PATH = "servicekey.json"

# Audio Detection Settings
MODEL_PATH = 'van.h5'
SAMPLE_RATE = 22050
DURATION = 4  # seconds
CONFIDENCE_THRESHOLD = 0.60  # 60% confidence required

# Device Settings
DEVICE_LOCATION_NAME = "Main Building - Ground Floor"  # Customize this
HEARTBEAT_INTERVAL = 30  # seconds

# Alert Settings
ENABLE_LOCATION = True  # Set to False if location services unavailable
ENABLE_SOUND_ALERTS = False  # Set to True for local sound alerts

# Debug Settings
VERBOSE_LOGGING = True
SAVE_AUDIO_SAMPLES = False  # Set to True to save detected audio clips