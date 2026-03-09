import React from 'react';

const StoryDetailsPage = async ({params}) => {
  const { id } = await params

      const devStory = [
  {
    "id": 1,
    "name": "Rahim Ahmed",
    "designation": "Frontend Developer",
    "company": "Tech Solutions BD",
    "experience": "3 Years",
    "skills": ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    "story": "Rahim started coding during college and built multiple responsive websites for local businesses, improving user experience and performance significantly.",
    "about": "Passionate frontend developer focused on clean design and interactive user experiences across modern web platforms.",
    "image": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
  },
  {
    "id": 2,
    "name": "Karim Hasan",
    "designation": "Backend Developer",
    "company": "Digital BD Ltd",
    "experience": "4 Years",
    "skills": ["Node.js", "Express.js", "MongoDB", "REST API", "JWT"],
    "story": "Karim specializes in building secure backend systems and scalable APIs serving thousands of active users daily.",
    "about": "Backend engineer experienced in database architecture, authentication systems, and high performance server development.",
    "image": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
  },
  {
    "id": 3,
    "name": "Sadia Akter",
    "designation": "Full Stack Developer",
    "company": "NextGen IT",
    "experience": "5 Years",
    "skills": ["React", "Node.js", "PostgreSQL", "Redux", "Docker"],
    "story": "Sadia developed complete web platforms integrating frontend and backend technologies delivering seamless digital product experiences.",
    "about": "Full stack developer passionate about scalable applications and modern JavaScript frameworks.",
    "image": "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
  },
  {
    "id": 4,
    "name": "Tanvir Hossain",
    "designation": "MERN Stack Developer",
    "company": "Innovatech BD",
    "experience": "3.5 Years",
    "skills": ["MongoDB", "Express", "React", "Node.js", "Firebase"],
    "story": "Tanvir builds dynamic web applications using MERN stack ensuring performance optimization and responsive interfaces.",
    "about": "Creative MERN stack developer building fast and scalable web applications.",
    "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
  },
  {
    "id": 5,
    "name": "Nusrat Jahan",
    "designation": "UI Developer",
    "company": "Creative Soft BD",
    "experience": "2 Years",
    "skills": ["HTML", "CSS", "SASS", "Bootstrap", "JavaScript"],
    "story": "Nusrat transforms complex designs into pixel perfect responsive interfaces improving overall website accessibility.",
    "about": "UI specialist creating clean, responsive and user friendly web interfaces.",
    "image": "https://images.unsplash.com/photo-1544005313-94ddf0286df2"
  },
  {
    "id": 6,
    "name": "Mahmudul Islam",
    "designation": "Software Engineer",
    "company": "CodeCraft BD",
    "experience": "6 Years",
    "skills": ["TypeScript", "Next.js", "Node.js", "GraphQL", "MySQL"],
    "story": "Mahmudul architects scalable web systems focusing on performance optimization and maintainable clean code practices.",
    "about": "Experienced software engineer building enterprise level web applications.",
    "image": "https://images.unsplash.com/photo-1502767089025-6572583495b0"
  },
  {
    "id": 7,
    "name": "Farzana Rahman",
    "designation": "Frontend Engineer",
    "company": "Bright Future IT",
    "experience": "4 Years",
    "skills": ["React", "Vue.js", "JavaScript", "CSS3", "REST API"],
    "story": "Farzana crafts modern interactive web applications enhancing usability and delivering seamless browser experiences.",
    "about": "Frontend engineer passionate about JavaScript frameworks and UI performance.",
    "image": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
  },
  {
    "id": 8,
    "name": "Imran Chowdhury",
    "designation": "Backend Engineer",
    "company": "SoftBD Solutions",
    "experience": "5 Years",
    "skills": ["Laravel", "PHP", "MySQL", "API Development", "Authentication"],
    "story": "Imran develops secure backend services and robust database systems supporting enterprise grade applications.",
    "about": "Backend engineer experienced in PHP frameworks and scalable database systems.",
    "image": "https://images.unsplash.com/photo-1519345182560-3f2917c472ef"
  },
  {
    "id": 9,
    "name": "Jannatul Ferdous",
    "designation": "Web Application Developer",
    "company": "SmartTech BD",
    "experience": "3 Years",
    "skills": ["React", "Node.js", "MongoDB", "Express", "Git"],
    "story": "Jannatul builds full featured web applications integrating frontend interfaces with optimized backend services.",
    "about": "Web developer focused on modern JavaScript and scalable solutions.",
    "image": "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7"
  },
  {
    "id": 10,
    "name": "Shakib Mahmud",
    "designation": "Junior Web Developer",
    "company": "Future Code Lab",
    "experience": "1.5 Years",
    "skills": ["HTML", "CSS", "JavaScript", "React", "Firebase"],
    "story": "Shakib started freelancing early building responsive websites and gradually mastering modern frontend development tools.",
    "about": "Motivated junior developer eager to learn advanced web technologies.",
    "image": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
  },
  {
    "id": 11,
    "name": "Arif Hossain",
    "designation": "Full Stack Engineer",
    "company": "Dynamic Tech BD",
    "experience": "6 Years",
    "skills": ["Next.js", "Node.js", "MongoDB", "Docker", "AWS"],
    "story": "Arif leads web projects designing scalable architecture and mentoring junior developers across teams.",
    "about": "Senior full stack engineer building cloud integrated web systems.",
    "image": "https://images.unsplash.com/photo-1504593811423-6dd665756598"
  },
  {
    "id": 12,
    "name": "Mithila Islam",
    "designation": "React Developer",
    "company": "TechWave BD",
    "experience": "3 Years",
    "skills": ["React", "Redux", "JavaScript", "CSS Modules", "API Integration"],
    "story": "Mithila specializes in React applications delivering optimized components and reusable frontend structures.",
    "about": "React developer focused on reusable components and clean architecture.",
    "image": "https://images.unsplash.com/photo-1487412912498-0447578fcca8"
  },
  {
    "id": 13,
    "name": "Sabbir Ahmed",
    "designation": "Node.js Developer",
    "company": "CloudNet BD",
    "experience": "4 Years",
    "skills": ["Node.js", "Express", "MongoDB", "JWT", "Microservices"],
    "story": "Sabbir develops efficient APIs and microservices powering scalable web applications across industries.",
    "about": "Node.js developer building secure and scalable backend systems.",
    "image": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce"
  },
  {
    "id": 14,
    "name": "Tanjila Akter",
    "designation": "Web Designer & Developer",
    "company": "Creative Minds BD",
    "experience": "5 Years",
    "skills": ["HTML", "CSS", "JavaScript", "Figma", "React"],
    "story": "Tanjila blends design creativity with coding expertise delivering visually appealing responsive websites.",
    "about": "Creative web designer and developer focused on user centric design.",
    "image": "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
  },
  {
    "id": 15,
    "name": "Rifat Karim",
    "designation": "Frontend Specialist",
    "company": "WebCore BD",
    "experience": "4 Years",
    "skills": ["React", "Next.js", "Tailwind CSS", "JavaScript", "Performance Optimization"],
    "story": "Rifat improves frontend performance and builds scalable component driven web applications.",
    "about": "Frontend specialist focused on speed and scalable architecture.",
    "image": "https://images.unsplash.com/photo-1503443207922-dff7d543fd0e"
  },
  {
    "id": 16,
    "name": "Nayeem Islam",
    "designation": "Backend Developer",
    "company": "DataSoft BD",
    "experience": "5 Years",
    "skills": ["Django", "Python", "PostgreSQL", "REST API", "Docker"],
    "story": "Nayeem builds robust backend systems ensuring data security and high availability services.",
    "about": "Python backend developer building reliable web services.",
    "image": "https://images.unsplash.com/photo-1504257432389-52343af06ae3"
  },
  {
    "id": 17,
    "name": "Priya Sultana",
    "designation": "Frontend Developer",
    "company": "VisionTech BD",
    "experience": "2.5 Years",
    "skills": ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
    "story": "Priya develops engaging user interfaces focusing on responsiveness and cross browser compatibility.",
    "about": "Frontend developer passionate about responsive web design.",
    "image": "https://images.unsplash.com/photo-1517841905240-472988babdf9"
  },
  {
    "id": 18,
    "name": "Rakibul Hasan",
    "designation": "Full Stack Web Developer",
    "company": "Smart Solutions BD",
    "experience": "5 Years",
    "skills": ["MERN Stack", "TypeScript", "GraphQL", "MongoDB", "CI/CD"],
    "story": "Rakibul delivers end to end web solutions integrating frontend and backend efficiently.",
    "about": "Full stack developer building complete modern web ecosystems.",
    "image": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
  },
  {
    "id": 19,
    "name": "Sumaiya Rahman",
    "designation": "Web Developer",
    "company": "TechNova BD",
    "experience": "3 Years",
    "skills": ["React", "Node.js", "Firebase", "JavaScript", "CSS3"],
    "story": "Sumaiya creates interactive web applications improving client engagement and usability standards.",
    "about": "Web developer focused on interactive and user friendly applications.",
    "image": "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5"
  },
  {
    "id": 20,
    "name": "Ashraful Islam",
    "designation": "Senior Web Engineer",
    "company": "Digital Edge BD",
    "experience": "7 Years",
    "skills": ["Next.js", "Node.js", "AWS", "MongoDB", "System Design"],
    "story": "Ashraful designs scalable system architectures supporting high traffic web applications reliably.",
    "about": "Senior engineer experienced in scalable cloud based web platforms.",
    "image": "https://images.unsplash.com/photo-1502767089025-6572583495b0"
  }
]

const story =  devStory.find(story => story.id == id)

if(!story){
  return <h2>Story not found</h2>
}
  else{
     return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
        <img
          src={story.image}
          alt={story.name}
          
          className="w-60 h-60 "
        />

        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {story.name}
          </h1>

          <p className="text-gray-500 mt-2">
            {story.designation} at {story.company}
          </p>

          <p className="mt-2 text-sm text-gray-400">
            Experience: {story.experience}
          </p>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">About</h3>
            <p className="text-gray-600">{story.about}</p>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Story</h3>
            <p className="text-gray-600 leading-relaxed">
              {story.story}
            </p>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Skills</h3>
            <div className="flex flex-wrap gap-3">
              {story.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-500 text-white px-4 py-2 text-sm rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  }
 
};

export default StoryDetailsPage;