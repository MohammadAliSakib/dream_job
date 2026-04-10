import { MongoClient } from "mongodb";

const uri = "mongodb+srv://myapp:IScTuDWFCLmk8Fxx@cluster0.lx7vymy.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

const jobs = [
  {
    title: "Senior Frontend Developer",
    company: "Tech Solutions BD",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    mode: "Remote",
    salaryMin: 80000,
    salaryMax: 120000,
    description: "We are looking for an experienced Frontend Developer to lead our UI team. You will be responsible for building high-performance web applications using React and Next.js.",
    requirements: [
      "5+ years of experience with React",
      "Strong TypeScript skills",
      "Experience with modern CSS frameworks",
      "Ability to mentor junior developers"
    ],
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=TS",
    createdAt: new Date().toISOString(),
  },
  {
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Chittagong, Bangladesh",
    type: "Contract",
    mode: "Onsite",
    salaryMin: 50000,
    salaryMax: 75000,
    description: "Join our creative team to design beautiful user experiences for international clients. You should have a strong portfolio in Figma.",
    requirements: [
      "3+ years of experience in UI/UX design",
      "Expertise in Figma and Adobe Creative Suite",
      "Knowledge of responsive design principles",
      "Strong communication skills"
    ],
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=CS",
    createdAt: new Date().toISOString(),
  },
  {
    title: "Full Stack Engineer",
    company: "FinTech BD",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    mode: "Hybrid",
    salaryMin: 90000,
    salaryMax: 150000,
    description: "Build the future of banking in Bangladesh. We are looking for engineers comfortable with Node.js and React.",
    requirements: [
      "Strong understanding of Node.js and MongoDB",
      "Proficiency in React.js and state management",
      "Experience with cloud services (AWS/Azure)",
      "Passion for financial technology"
    ],
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=FB",
    createdAt: new Date().toISOString(),
  }
];

async function seed() {
  try {
    await client.connect();
    const db = client.db("dream_job");
    await db.collection("jobs").deleteMany({}); // Clear existing
    await db.collection("jobs").insertMany(jobs);
    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await client.close();
  }
}

seed();
