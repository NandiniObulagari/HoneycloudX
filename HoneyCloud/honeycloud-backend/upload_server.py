from flask import Flask, request
import os

app = Flask(__name__)

UPLOAD_FOLDER = r"C:\Users\Chetana\OneDrive\Desktop\HoneyCloud\honeycloud-backend\data"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route('/upload', methods=['POST'])
def upload():
    file = request.files['file']
    file.save(os.path.join(UPLOAD_FOLDER, file.filename))
    return "Upload successful", 200

app.run(host="0.0.0.0", port=8000)