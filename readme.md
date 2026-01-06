# WearStory - AI-Powered Personal Styling App

## Overview
An outfit styling assistant that uses LLM intelligence to help users understand and create outfits from their own wardrobe.

## Core Concept
WearStory takes the guesswork out of daily styling by teaching users the "why" behind good outfits and providing AI assistance for specific occasions using their real wardrobe.

## User Flow

### 1. Inventory Building
- Users add their clothing items to a personal inventory
- Each item contains relevant metadata (type, color, brand, season, etc.)
- Images stored for visual reference

### 2. Two Main Interaction Modes

#### Mode A: Outfit Analysis ("Explain My Look")
- User selects multiple items from their inventory
- LLM analyzes the combination and explains:
  - Why these pieces work together
  - What styling principles make it effective
  - The vibe/aesthetic it creates
- **Goal**: Give users reusable styling knowledge they can apply to future outfits

#### Mode B: Occasion-Based Styling ("Dress Me For...")
- User describes where they're going (e.g., "casual brunch", "job interview", "date night")
- LLM browses their inventory and suggests outfit combinations
- Recommendations are personalized to what they actually own

## Tech Stack (POC)

### Backend
- **Framework**: Python + FastAPI
- **Database**: PostgreSQL
- **Image Storage**: Local file system (`/static/clothing_items/`)
  - Images stored as files with path references in database
- **LLM**: Google Gemini API (multimodal support)

### Frontend
- **Framework**: Vanilla JavaScript + HTML/CSS
- **Purpose**: Simple, fast POC without framework overhead

### Architecture
```
┌─────────────────┐
│   Frontend      │
│  (HTML/JS/CSS)  │
└────────┬────────┘
         │
         ├─ Inventory Management (add/edit/view items)
         ├─ Visual Outfit Builder (select items)
         └─ LLM Chat Interface
         │
         ▼
┌─────────────────┐
│  FastAPI Backend│
└────────┬────────┘
         │
         ├──► PostgreSQL (metadata, paths)
         ├──► Local Storage (images)
         └──► Gemini API (styling analysis)
```

## Features (POC Scope)

### MVP Features
1. **Clothing Inventory CRUD**
   - Add items with image upload
   - View all items in inventory
   - Edit/delete items

2. **Outfit Analysis**
   - Select multiple items from inventory
   - Get LLM explanation of the outfit's styling

3. **Occasion-Based Recommendations**
   - Describe an occasion
   - Receive outfit suggestions from inventory

### Future Enhancements
- Multi-user support
- Outfit history & favorites
- Style preferences learning
- Weather-based suggestions
- Cloud storage integration
- Mobile app

## Getting Started

### Prerequisites
- Python 3.9+
- PostgreSQL
- Google Gemini API key

### Installation
```bash
# Clone repository
git clone <repo-url>
cd wearstory

# Install dependencies
pip install -r requirements.txt

# Set up database
# (instructions to be added)

# Configure environment
cp .env.example .env
# Add your Gemini API key to .env

# Run application
uvicorn main:app --reload
```

## Project Status
🚧 **In Development** - POC Phase

## License
TBD
