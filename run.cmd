@echo off
echo Installing dependencies...
pip install -r requirements.txt

echo Starting Text-to-Speech Server...
python app.py

pause