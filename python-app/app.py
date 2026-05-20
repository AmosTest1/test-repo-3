import os
import subprocess
import pickle
import yaml
import sqlite3
from flask import Flask, request, render_template_string

app = Flask(__name__)

# SQL Injection
@app.route('/user')
def get_user():
    user_id = request.args.get('id')
    conn = sqlite3.connect('users.db')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE id = " + user_id)
    return str(cursor.fetchall())

# Command injection
@app.route('/run')
def run_command():
    cmd = request.args.get('cmd')
    output = subprocess.check_output(cmd, shell=True)
    return output

# SSTI (Server Side Template Injection)
@app.route('/hello')
def hello():
    name = request.args.get('name', 'World')
    template = '<h1>Hello ' + name + '!</h1>'
    return render_template_string(template)

# Insecure deserialization
@app.route('/load', methods=['POST'])
def load_data():
    data = request.get_data()
    obj = pickle.loads(data)
    return str(obj)

# Unsafe YAML loading
@app.route('/config', methods=['POST'])
def load_config():
    data = request.get_data()
    config = yaml.load(data, Loader=yaml.FullLoader)
    return str(config)

# Hardcoded secrets
API_KEY = "EXAMPLE_API_KEY_NOT_REAL_12345"
DB_PASSWORD = "super_secret_password_123"
AWS_SECRET = "EXAMPLE_AWS_SECRET_NOT_REAL_KEY"

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')

