import Card from "./Card";
function App() {
  const profiles = [
    {
      id: 1,
      name: "Mark",
      title: "Frontend developer",
      bio: "I like to work with different frontend technologies and play video games.",
    },
    {
      id: 2,
      name: "Sarah",
      title: "Backend developer",
      bio: "I enjoy building scalable APIs and working with databases.",
    },
    {
      id: 3,
      name: "John",
      title: "Full stack developer",
      bio: "I work on both frontend and backend and love solving complex problems.",
    },
    {
      id: 4,
      name: "Emma",
      title: "UI/UX designer",
      bio: "I focus on creating clean, user-friendly, and accessible designs.",
    },
    {
      id: 5,
      name: "David",
      title: "Mobile app developer",
      bio: "I build Android and iOS apps and enjoy optimizing performance.",
    },
    {
      id: 6,
      name: "Olivia",
      title: "Software tester",
      bio: "I make sure applications are bug-free and meet quality standards.",
    },
    {
      id: 7,
      name: "Liam",
      title: "DevOps engineer",
      bio: "I automate deployments and manage cloud infrastructure.",
    },
    {
      id: 8,
      name: "Sophia",
      title: "Data analyst",
      bio: "I analyze data to find patterns and help teams make decisions.",
    },
    {
      id: 9,
      name: "Noah",
      title: "Machine learning engineer",
      bio: "I build intelligent systems using data and algorithms.",
    },
    {
      id: 10,
      name: "Ava",
      title: "Product manager",
      bio: "I bridge the gap between users, designers, and developers.",
    },
  ];

  return (
    <div className="flexible-container">
      {profiles.map((profile) => (
        <Card
          key={profile.id}
          name={profile.name}
          title={profile.title}
          bio={profile.bio}
        />
      ))}
    </div>
  );
}

export default App;
