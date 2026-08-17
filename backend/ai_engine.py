import os
from groq import Groq
from dotenv import load_dotenv

# ✅ Load .env file
load_dotenv()

# ✅ Get API key
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    raise ValueError("❌ GROQ_API_KEY not found. Check your .env file")

# ✅ Initialize client
client = Groq(api_key=GROQ_API_KEY)


def generate_content(topic: str, content_type: str) -> str:
    """
    Generate Instagram content based on type:
    caption | script | news
    """

    # 🔒 Validate input
    if not topic or not content_type:
        return "❌ Topic or content type missing"

    content_type = content_type.lower()

    try:
        # 🎯 Prompt Builder
        prompt = build_prompt(topic, content_type)

        # 🤖 AI Call
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "system",
                    "content": "You are an expert Instagram content creator who creates viral, engaging and modern content."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.7,
            max_tokens=800
        )

        # 📤 Safe Extraction
        if not response.choices:
            return "❌ No response from AI"

        result = response.choices[0].message.content.strip()

        return result

    except Exception as e:
        print("❌ ERROR in AI Engine:", str(e))
        return "❌ Something went wrong while generating content."


# ✅ Separate Prompt Function (BEST PRACTICE)
def build_prompt(topic: str, content_type: str) -> str:

    if content_type == "caption":
        return f"""
You are a viral Instagram caption expert.

Create:
- 1 engaging caption with emojis
- Strong CTA (follow/like/comment/share)
- 20 viral + niche hashtags

Topic: {topic}

Make it short, relatable, and highly engaging.
"""

    elif content_type == "script":
        return f"""
You are a viral Instagram reel creator.

Create:
- Hook (first 3 seconds - scroll stopping)
- Scene-by-scene breakdown
- Voiceover script
- Strong CTA

Topic: {topic}

Make it highly engaging and optimized for reels.
"""

    elif content_type == "news":
        return f"""
You are a trending AI news creator.

Create:
- Breaking news style intro
- Simple explanation
- Reel script (scene-wise)
- Voiceover
- Caption with emojis
- 20 hashtags

Topic: {topic}

Make it exciting, simple and viral.
"""

    else:
        return f"""
Create engaging Instagram content.

Topic: {topic}
"""