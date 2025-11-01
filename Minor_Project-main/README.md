# Minor_Project
Vitamin deficiencies are a critical global health issue, affecting approximately 2 billion people and contributing to what experts term "hidden hunger." Deficiencies in essential vitamins such as A, D, and B12 are prevalent, with over 30% of the global population impacted. Vitamin A deficiency alone affects 190 million preschool children in low- and middle-income countries, leading to weakened immunity and higher mortality rates. Similarly, nearly 1 billion people globally suffer from Vitamin D deficiency, heightening the risk of chronic diseases. Traditional approaches to tackling these deficiencies, such as pharmaceutical supplements, are often costly, unsustainable, and primarily address symptoms rather than underlying causes. The dietary supplements market, valued at $220.8 billion, underscores society's reliance on such temporary fixes. 
NutriGuide aims to redefine how vitamin deficiencies are managed by promoting a natural, food-based, and personalized approach. Leveraging AI and machine learning, the platform enables users to upload medical reports or input symptoms to receive targeted dietary recommendations. For instance, consuming fortified cereals or fatty fish could address up to 30% of global Vitamin D deficiencies. NutriGuide also considers dietary preferences, offering tailored solutions for vegetarians and non-vegetarians, emphasizing sustainable, long-term health improvements through natural remedies.

# NutriGuide - (Vitamin Deficiency System)

This project implements real user authentication for the NutriGuide website using MongoDB Atlas for data storage.

## Setup Instructions

### Prerequisites
- Node.js and npm installed on your system
- MongoDB Atlas account (connection string already configured)

### Installation

1. Install the required dependencies:
   ```
   npm install
   ```

2. Update the MongoDB connection string in `server.js`:
   - Replace `<db_password>` with your actual MongoDB Atlas password in both connection strings (lines 22 and 29)

### Running the Application

1. Start the server:
   ```
   npm start
   ```
   Or for development with auto-restart:
   ```
   npm run dev
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:3000/login.html
   ```

## Features

- User registration with secure password hashing
- MongoDB Atlas database integration
- Responsive UI with form validation
- Different vitamin deficiences with their food recomendation

## Database Structure

The application uses a MongoDB collection called `users` with the following schema:

- `username`: String (unique)
- `email`: String (unique)
- `password`: String (hashed)
- `createdAt`: Date

## Security Features

- Password hashing using bcryptjs
- Session-based authentication
- CORS protection
- Secure MongoDB connection
