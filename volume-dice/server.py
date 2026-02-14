# server.py — Volume Dice Backend
# Controls your laptop volume based on dice roll
#
# SETUP:
# 1. Install dependencies:
#    pip install flask pycaw comtypes flask-cors
#
# 2. Run this file:
#    python server.py
#
# 3. Open index.html with Live Server
# ─────────────────────────────────────────────

from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os
# Initialize volume control once at startup
from pycaw.pycaw import AudioUtilities
_speakers = AudioUtilities.GetSpeakers()
_volume = _speakers.EndpointVolume

app = Flask(__name__)
CORS(app)  # Allow requests from the website

# ── VOLUME CONTROL (Windows) ──────────────────
def set_volume_windows(level):
    """Set volume on Windows using pycaw"""
    try:
        _volume.SetMasterVolumeLevelScalar(level / 100.0, None)
        return True
    except Exception as e:
        print(f"Windows volume error: {e}")
        return False

# ── VOLUME CONTROL (Mac) ──────────────────────
def set_volume_mac(level):
    """Set volume on Mac using osascript"""
    try:
        os.system(f"osascript -e 'set volume output volume {level}'")
        return True
    except Exception as e:
        print(f"Mac volume error: {e}")
        return False

# ── VOLUME CONTROL (Linux) ────────────────────
def set_volume_linux(level):
    """Set volume on Linux using amixer"""
    try:
        os.system(f"amixer -D pulse sset Master {level}%")
        return True
    except Exception as e:
        print(f"Linux volume error: {e}")
        return False

# ── DETECT OS AND SET VOLUME ──────────────────
def set_volume(level):
    """Automatically detect OS and set volume"""
    # Clamp between 0 and 100
    level = max(0, min(100, int(level)))

    platform = sys.platform

    if platform == "win32":
        success = set_volume_windows(level)
    elif platform == "darwin":
        success = set_volume_mac(level)
    else:
        success = set_volume_linux(level)

    return success, level

# ── API ROUTES ────────────────────────────────

@app.route('/')
def home():
    return jsonify({
        "status": "AURA Volume Dice Server running!",
        "platform": sys.platform,
        "endpoints": {
            "set_volume": "POST /set-volume with { volume: 0-100 }",
            "get_status": "GET /status"
        }
    })

@app.route('/set-volume', methods=['POST'])
def set_volume_route():
    try:
        data = request.get_json()
        volume = data.get('volume', 50)

        success, clamped_level = set_volume(volume)

        if success:
            print(f"✅ Volume set to {clamped_level}%")
            return jsonify({
                "success": True,
                "volume": clamped_level,
                "message": f"Volume set to {clamped_level}%"
            })
        else:
            return jsonify({
                "success": False,
                "message": "Failed to set volume. Check console for errors."
            }), 500

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

@app.route('/status', methods=['GET'])
def status():
    return jsonify({
        "status": "running",
        "platform": sys.platform
    })

# ── START SERVER ──────────────────────────────
if __name__ == '__main__':
    print("=" * 45)
    print("  🎲 AURA Volume Dice Server")
    print("=" * 45)
    print(f"  Platform: {sys.platform}")
    print(f"  Running at: http://localhost:5000")
    print(f"  Now open index.html with Live Server!")
    print("=" * 45)
    app.run(host='0.0.0.0', port=5000, debug=False)
