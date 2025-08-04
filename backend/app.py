import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import openai
import pymongo
import pyttsx3
import speech_recognition as sr

load_dotenv()

app = Flask(__name__)
CORS(app)

OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')
MONGO_URI = os.getenv('MONGO_URI')

openai.api_key = OPENAI_API_KEY

mongo_client = pymongo.MongoClient(MONGO_URI)
db = mongo_client['zyeon']
conversations = db['conversations']

engine = pyttsx3.init()

def speak(text: str):
    engine.say(text)
    engine.runAndWait()

@app.route('/')
def index():
    return 'ZYEON AI Assistant'

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.get_json()
    message = data.get('message')
    if not message:
        return jsonify({'error': 'No message provided'}), 400

    conversations.insert_one({'role': 'user', 'message': message})

    completion = openai.ChatCompletion.create(
        model='gpt-3.5-turbo',
        messages=[{'role': 'user', 'content': message}]
    )
    response_text = completion['choices'][0]['message']['content']

    conversations.insert_one({'role': 'assistant', 'message': response_text})

    speak(response_text)

    return jsonify({'response': response_text})

@app.route('/api/voice', methods=['POST'])
def voice():
    recognizer = sr.Recognizer()
    with sr.Microphone() as source:
        audio = recognizer.listen(source, phrase_time_limit=5)
    try:
        message = recognizer.recognize_google(audio)
    except sr.UnknownValueError:
        return jsonify({'error': 'Could not understand audio'}), 400

    conversations.insert_one({'role': 'user', 'message': message})

    completion = openai.ChatCompletion.create(
        model='gpt-3.5-turbo',
        messages=[{'role': 'user', 'content': message}]
    )
    response_text = completion['choices'][0]['message']['content']

    conversations.insert_one({'role': 'assistant', 'message': response_text})

    speak(response_text)

    return jsonify({'transcript': message, 'response': response_text})

if __name__ == '__main__':
    app.run(debug=True)
