# How to Customize Your Portfolio

This portfolio is structured so that **anyone can edit it without knowing React**. All the content is in easy-to-edit files.

---

## 📁 File Structure

```
src/
├── data/                          ← Edit THESE files to change your content
│   ├── personalInfo.js            ← Your name, title, bio, email, phone
│   ├── socialLinks.js             ← GitHub, LinkedIn, Resume URLs
│   ├── navigation.js              ← Menu links at top
│   ├── skills.js                  ← All your skills
│   ├── projects.js                ← Your projects
│   ├── education.js               ← Your degrees and education
│   ├── certifications.js          ← Your certifications
│   └── experience.js              ← Your work/internship experience
├── components/                    ← Reusable components (don't edit these)
└── App.js                         ← Main page (don't edit this)
```

---

## 🎯 What to Edit

### 1️⃣ Your Personal Info
**File:** `src/data/personalInfo.js`

```javascript
export const personalInfo = {
  name: "YOUR NAME HERE",
  title: "YOUR JOB TITLE HERE",
  profileImage: "/profile.jpeg",              // Replace with your image in /public folder
  email: "your.email@gmail.com",
  phone: "+91 YOUR PHONE NUMBER",
  bio: [
    "Paragraph 1 about yourself",
    "Paragraph 2 about yourself",
    "Paragraph 3 about yourself"
  ],
  heroDescription: "One line about yourself that appears on the hero section",
  year: 2026                                  // Change to current year
};
```

**To-do:**
- [ ] Change `name` to your name
- [ ] Change `title` to your job title
- [ ] Replace `/profile.jpeg` with your photo (put image in `/public` folder)
- [ ] Change email and phone
- [ ] Update bio paragraphs
- [ ] Update hero description
- [ ] Change year to current year

---

### 2️⃣ Your Social Links
**File:** `src/data/socialLinks.js`

```javascript
export const socialLinks = {
  github: "https://github.com/YOUR-USERNAME",
  linkedin: "https://linkedin.com/in/YOUR-USERNAME",
  resume: "/resume.pdf"                       // Replace with your resume in /public folder
};
```

**To-do:**
- [ ] Replace GitHub username
- [ ] Replace LinkedIn username
- [ ] Upload your resume PDF to `/public` folder

---

### 3️⃣ Your Skills
**File:** `src/data/skills.js`

```javascript
export const skillsData = [
  {
    category: "Languages",
    skills: ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"]
  },
  {
    category: "AI & ML",
    skills: ["Machine Learning", "Deep Learning", "Computer Vision", "Image Processing", "LLMs"]
  },
  {
    category: "Frameworks & Tools",
    skills: ["FastAPI", "Flask", "Ollama", "ServiceNow", "Data Visualization"]
  }
];
```

**To-do:**
- [ ] Replace each skill with YOUR skills
- [ ] You can add more categories by adding a new object
- [ ] You can add/remove skills in any category

**Example - Add a new category:**
```javascript
{
  category: "Databases",
  skills: ["MongoDB", "PostgreSQL", "MySQL"]
}
```

---

### 4️⃣ Your Projects
**File:** `src/data/projects.js`

```javascript
export const projectsData = [
  {
    icon: "🎓",                              // You can use any emoji
    title: "Project Name",
    description: "Description of what your project does",
    tech: "Technologies Used • Separated • By Bullet"
  },
  // Add more projects like this
];
```

**To-do:**
- [ ] Replace project titles and descriptions
- [ ] Change emoji icons (use your favorite emojis)
- [ ] Update tech stack for each project
- [ ] Add more projects by copying and pasting the format

**Example - Add new project:**
```javascript
{
  icon: "🚀",
  title: "My Awesome App",
  description: "An amazing web application that does XYZ",
  tech: "React • Node.js • MongoDB"
}
```

---

### 5️⃣ Your Education
**File:** `src/data/education.js`

```javascript
export const educationData = [
  {
    badge: "B.Tech",                         // Short label like B.Tech, Diploma, XII
    institution: "University Name",
    degree: "Your Degree Name",
    marks: "CGPA: 8.14"                      // Can be CGPA or Marks
  }
];
```

**To-do:**
- [ ] Replace institution names
- [ ] Update degree names
- [ ] Update your CGPA or marks

---

### 6️⃣ Your Certifications
**File:** `src/data/certifications.js`

```javascript
export const certificationsData = [
  "Certification Name 1",
  "Certification Name 2",
  "Certification Name 3",
  // Add more like this
];
```

**To-do:**
- [ ] Replace with YOUR certifications
- [ ] Add or remove certifications as needed

---

### 7️⃣ Your Professional Experience
**File:** `src/data/experience.js`

```javascript
export const experienceData = {
  title: "Job Title",
  role: "Internship / Full-time / Part-time",
  points: [
    "Achievement or responsibility 1",
    "Achievement or responsibility 2",
    "Achievement or responsibility 3",
    "Achievement or responsibility 4"
  ]
};
```

**To-do:**
- [ ] Change job title
- [ ] Update role type
- [ ] Replace experience points with yours

---

### 8️⃣ Navigation Menu
**File:** `src/data/navigation.js`

```javascript
export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];
```

**Usually you don't need to change this.** But if you want to add/remove menu items:
```javascript
{ name: "Menu Name", href: "#section-id" }
```

---

## 🎨 Styling Changes

All colors, fonts, and layouts are in `src/App.css`. 

**Main colors you can change:**
- `#0066ff` - Primary blue color
- `#00d4ff` - Secondary cyan color
- `#ff6b35` - Orange/accent color
- `#fff` - White background
- `#000` - Black text

**Example - Change primary color:**
Find `#0066ff` in `App.css` and replace it with your color code.

---

## 📝 Image Files

Place your files in the `/public` folder:

```
public/
├── profile.jpeg        ← Your profile photo
├── resume.pdf          ← Your resume PDF
└── index.html
```

---

## ✅ Checklist to Customize

- [ ] **Basic Info**: Update name, title, bio, email, phone in `personalInfo.js`
- [ ] **Images**: Add your profile photo and resume to `/public`
- [ ] **Links**: Update GitHub and LinkedIn URLs
- [ ] **Skills**: Replace with your skills in `skills.js`
- [ ] **Projects**: Update your projects in `projects.js`
- [ ] **Education**: Update your education in `education.js`
- [ ] **Certifications**: Add your certifications in `certifications.js`
- [ ] **Experience**: Update your internship/work experience in `experience.js`
- [ ] **Test**: Run `npm start` and check everything looks good

---

## 🚀 How to Run

```bash
# Install dependencies (only first time)
npm install

# Start the portfolio
npm start

# Open http://localhost:3000 in your browser
```

---

## 💡 Tips

1. **Keep formatting consistent** - Use the same format when adding items
2. **Test after changes** - Run `npm start` to see updates
3. **Use emojis** - Projects can use any emoji for icons
4. **Keep descriptions short** - 1-2 sentences per project/skill is best
5. **Update regularly** - Keep your portfolio current with your latest projects and skills

---

## ❓ Common Questions

**Q: Can I add more projects?**
A: Yes! Add new objects to the array in `projects.js` following the same format.

**Q: Can I change the colors?**
A: Yes! Edit `src/App.css` and change the hex color codes.

**Q: Can I add new sections?**
A: That requires editing `App.js` and creating new components. Better to stick with the existing structure!

**Q: Where do I put my profile photo?**
A: Save it as `profile.jpeg` in the `/public` folder, then update `personalInfo.js` with the filename.

**Q: How do I make it live online?**
A: Deploy to Vercel or GitHub Pages (instructions on those platforms).

---

## 🎓 Share with Classmates

To use this template:
1. Share this whole folder
2. Tell them to follow this guide
3. They only need to edit files in `src/data/` folder
4. Run `npm start` to see their portfolio!

Happy customizing! 🚀
