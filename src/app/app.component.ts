import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "Angular",
  "Bootstrap",
  "Git",
  "GitHub",
  "REST API",
  "RxJS"
];

// 2️⃣ Frontend Technologies
 frontendTech = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "Angular",
  "React",
  "Bootstrap",
  "Tailwind CSS",
  "SASS",
  "Webpack"
];

// 3️⃣ Backend Skills
 backendSkills = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Firebase",
  "REST API",
  "JWT",
  "GraphQL",
  "Docker"
];

// 4️⃣ Databases
 databases = [
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "SQLite",
  "Oracle",
  "Redis",
  "Firebase",
  "DynamoDB",
  "Cassandra",
  "MariaDB"
];

// 5️⃣ Tools
 tools = [
  "VS Code",
  "Git",
  "GitHub",
  "Postman",
  "Chrome DevTools",
  "NPM",
  "Webpack",
  "Jira",
  "Figma",
  "Slack"
];

// 6️⃣ Soft Skills
 softSkills = [
  "Communication",
  "Teamwork",
  "Problem Solving",
  "Time Management",
  "Adaptability",
  "Leadership",
  "Creativity",
  "Critical Thinking",
  "Work Ethic",
  "Decision Making"
];

// 7️⃣ Mobile Brands (useful for your shop project 📱)
 mobileBrands = [
  "Apple",
  "Samsung",
  "OnePlus",
  "Xiaomi",
  "Realme",
  "Oppo",
  "Vivo",
  "Motorola",
  "Nokia",
  "Nothing"
];

// 8️⃣ Operating Systems
 operatingSystems = [
  "Windows",
  "macOS",
  "Linux",
  "Android",
  "iOS",
  "Ubuntu",
  "Debian",
  "Fedora",
  "Chrome OS",
  "Unix"
];

// 9️⃣ Programming Languages
 programmingLanguages = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C",
  "C++",
  "C#",
  "Go",
  "Rust",
  "PHP"
];

// 🔟 Web Concepts
 webConcepts = [
  "HTTP",
  "HTTPS",
  "REST",
  "CORS",
  "JWT",
  "OAuth",
  "SPA",
  "SSR",
  "SEO",
  "Web Security"
];

employees = [
  {
    empId: "EMP01",
    name: "Amit Sharma",
    department: "IT",
    designation: "Frontend Developer",
    salary: 45000
  },
  {
    empId: "EMP02",
    name: "Neha Verma",
    department: "HR",
    designation: "HR Executive",
    salary: 38000
  },
  {
    empId: "EMP03",
    name: "Rohit Mehta",
    department: "Finance",
    designation: "Accountant",
    salary: 42000
  },
  {
    empId: "EMP04",
    name: "Pooja Nair",
    department: "Marketing",
    designation: "Marketing Manager",
    salary: 50000
  },
  {
    empId: "EMP05",
    name: "Kunal Singh",
    department: "Sales",
    designation: "Sales Executive",
    salary: 36000
  }
];


}
