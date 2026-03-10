Here is a `README.md` file for your GitHub repository, based on the project documentation for **GyanGuru: AI Powered Learning Assistant**.

# GyanGuru: AI-Powered ML Learning Assistant

GyanGuru is a revolutionary AI-powered web application designed to transform how students, educators, and professionals learn Machine Learning concepts. It leverages Google's advanced **Gemini 2.0 Flash AI** models to provide a comprehensive, personalized learning experience through multiple interactive modalities.

## 🚀 Features

The platform delivers a multi-modal learning experience through four distinct modalities:

* 
**Text Explanations**: Structured, markdown-formatted educational content with clear learning objectives.


* 
**Code Generation**: Production-ready Python implementations with detailed comments, automatic dependency detection, and clear execution instructions.


* 
**Audio Learning**: Conversational, educational narration converted into natural-sounding audio using **gTTS**.


* 
**Visual Diagrams**: Technical diagram specifications and visual illustrations generated through AI backends like Gemini or Stable Diffusion.



## 🛠️ Tech Stack

* 
**Backend**: Flask 


* 
**AI Engine**: Google Gemini 2.0 Flash 


* 
**Frontend**: HTML5, CSS3, JavaScript 


* 
**Audio**: gTTS (Google Text-to-Speech) 


* 
**Image Processing**: Pillow (PIL) 



## 📂 Project Structure

```text
ML_LEARNING_ASSISTANT/
├── static/
│   ├── CSS/
│   │   └── style.css
│   ├── images/
│   └── js/
│       ├── audio_learning.js
│       ├── code_generation.js
│       ├── image_visualization.js
│       ├── main.js
│       └── text_explanation.js
├── templates/
│   ├── 404.html
│   ├── audio_learning.html
│   ├── code_generation.html
│   ├── index.html
│   └── text_explanation.html
├── utils/
├── .env                  # API keys and config
├── app.py                # Main Flask application
└── requirements.txt      # Project dependencies

```



## ⚙️ Installation

1. **Clone the repository**:
```bash
git clone <your-repository-url>
cd ML_LEARNING_ASSISTANT

```


2. **Set up a virtual environment**:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

```





3. **Install dependencies**:
```bash
pip install -r requirements.txt

```





4. **Configure Environment Variables**:
Create a `.env` file in the root directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
HF_API_KEY=your_huggingface_api_key_here
SECRET_KEY=your_secret_key_here
FLASK_ENV=development

```





5. **Run the application**:
```bash
python app.py

```






## 📖 Usage

1. Open your browser and navigate to `http://127.0.0.1:5000`.


2. Choose a learning modality (Text, Code, Audio, or Visual).


3. Enter a Machine Learning topic (e.g., "Backpropagation" or "K-Means Clustering").


4. Select the desired complexity level and click **Generate**.



---

Developed with educational best practices to bridge the gap between complex ML concepts and accessible learning experiences.
