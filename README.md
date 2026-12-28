🎓 CertiNest – Bulk Digital Certificate Generator

CertiNest is a web-based bulk digital certificate generation system built using TypeScript, Node.js, Express.js, and Docker. It allows users to generate individual PDF certificates for multiple participants at once and download all certificates together as a ZIP file.

🚀 Features

- Bulk Certificate Generation: Generate multiple certificates in a single operation.
- Individual PDF Certificates: Each participant receives a separate PDF certificate.
- Unique Certificate ID: Automatically generates a unique ID for every certificate.
- ZIP Download: Download all generated certificates in one ZIP file.
- Custom Certificate Details: Add organization name, event name, certificate date, and participant names.
- PDF Design: Generates professionally formatted certificates.
- Docker Support: Containerized application for consistent deployment.
- Input Validation: Validates participant information before certificate generation.

🛠️ Tech Stack

Technology| Purpose
TypeScript| Backend development
Node.js| Runtime environment
Express.js| Backend API
PDFKit| PDF certificate generation
Archiver| ZIP file creation
HTML| Frontend structure
CSS| User interface styling
JavaScript| Frontend functionality
Docker| Application containerization

📂 Project Structure

CertiNest/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── src/
│   └── index.ts
│
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json

⚙️ Installation and Setup

1. Clone the repository

git clone https://github.com/jaiyajaiya1011-tech/CertiNest.git

2. Navigate to the project directory

cd CertiNest

3. Install dependencies

npm install

4. Build the project

npm run build

5. Start the application

npm run dev

6. Open in browser

http://localhost:3000

🐳 Run with Docker

Build Docker image

docker build -t certinest .

Run Docker container

docker run -p 3000:3000 certinest

Using Docker Compose

docker compose up --build

📌 How It Works

1. Enter the organization name.
2. Enter the course or event name.
3. Select the certificate date.
4. Enter participant names, one name per line.
5. Click Generate Certificates.
6. The system creates a separate PDF certificate for each participant.
7. Download all certificates together in a ZIP file.

🎯 Project Objective

The main objective of CertiNest is to simplify the process of generating certificates for events, workshops, courses, and competitions. It reduces repetitive manual work by automating individual certificate creation for multiple participants.

🔮 Future Enhancements

- Certificate verification using unique IDs.
- QR code integration.
- Custom certificate templates.
- CSV and Excel participant import.
- Organization logo and signature uploads.
- Certificate history and management dashboard.

👩‍💻 Developer

Jaiya Dharshini R.S.

B.Tech – Information Technology

GitHub: "@jaiyajaiya1011-tech" (https://github.com/jaiyajaiya1011-tech)

---

⭐ If you find this project useful, consider giving it a star!

Built with ❤️ using TypeScript and Docker.