# Janani Palanivel — Portfolio

A responsive black-and-red personal developer portfolio built with React, Vite, Framer Motion and Lucide React.

## Requirements
- Node.js LTS
- npm

## Run locally
1. Extract the ZIP file.
2. Open the extracted `Janani_Palanivel_Portfolio` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown in the terminal (usually http://localhost:5173).

## Create a production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## Personalise before publishing
- Review `src/data/portfolio.js` and update any project details, skills or descriptions.
- Add your own profile photo to `public/` if desired, then update the image path in `src/data/portfolio.js`.
- Add a PDF resume as `public/Janani-Palanivel-Resume.pdf` to enable the resume download button.
- Only list tools and technologies you can confidently discuss in an interview.

## Deploy to Vercel
1. Push this project to your GitHub repository.
2. Sign in at https://vercel.com and import the repository.
3. Keep the default Vite settings: build command `npm run build`, output directory `dist`.
4. Deploy.

## Contact form
The contact form opens the visitor's default email application with a pre-filled message addressed to `jananipalanivel5@gmail.com`. It does not store submissions on a server.
