# Fiza Majid — Portfolio

React + Vite portfolio site.

## Run locally
```
npm install
npm run dev
```

## Build
```
npm run build
```

## Swap in your photo
Edit `src/components/Hero.jsx` — replace the `.photo-placeholder` div with:
```jsx
<img src="/your-photo.jpg" alt="Fiza Majid" />
```
and drop `your-photo.jpg` into the `public/` folder.

## Add your resume
Drop `resume.pdf` into `public/`, then in `src/components/Hero.jsx` swap the
resume button's `onClick` handler for a plain link: `href="/resume.pdf" download`.
