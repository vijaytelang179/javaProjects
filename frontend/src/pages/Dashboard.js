import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const initialProfile = {
  name: "Student Name",
  headline: "Aspiring Software Engineer",
  bio: "I build web applications, portfolios, and solutions that help teams scale faster.",
  university: "ABC University",
  usn: "4MG21CS001",
  semester: "6",
  cgpa: "9.2",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    techStack: "",
    projectLink: "",
  });
  const [profile, setProfile] = useState(initialProfile);
  const [skills, setSkills] = useState(["React", "Java", "SQL"]);
  const [skillInput, setSkillInput] = useState("");
  const [certifications, setCertifications] = useState([
    { title: "React Developer", issuer: "Coursera", skill: "React" },
    { title: "Java Programming", issuer: "Udemy", skill: "Java" },
  ]);
  const [certForm, setCertForm] = useState({ title: "", issuer: "", skill: "" });
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  const email = localStorage.getItem("email");

  useEffect(() => {
    if (!email) {
      navigate("/");
      return;
    }

    const storedData = localStorage.getItem("studentProfile");
    if (storedData) {
      const parsed = JSON.parse(storedData);
      setProfile(parsed.profile || initialProfile);
      setSkills(parsed.skills || ["React", "Java", "SQL"]);
      setCertifications(
        parsed.certifications || [
          { title: "React Developer", issuer: "Coursera", skill: "React" },
          { title: "Java Programming", issuer: "Udemy", skill: "Java" },
        ]
      );
    }

    const fetchProjects = async () => {
      try {
        const res = await API.get(`/projects/${encodeURIComponent(email)}`);
        setProjects(res.data);
      } catch (err) {
        console.error("Failed to fetch projects", err);
      }
    };

    fetchProjects();
  }, [email, navigate]);

  useEffect(() => {
    localStorage.setItem(
      "studentProfile",
      JSON.stringify({ profile, skills, certifications })
    );
  }, [profile, skills, certifications]);

  const handleAddProject = async () => {
    if (!projectForm.title || !projectForm.description) {
      alert("Project title and description are required.");
      return;
    }

    try {
      const res = await API.post("/projects", projectForm);
      setProjects((prev) => [...prev, res.data]);
      setProjectForm({ title: "", description: "", techStack: "", projectLink: "" });
    } catch (err) {
      console.error("Failed to add project", err);
      alert("Unable to add project. Check your login and try again.");
    }
  };

  const handleAddSkill = () => {
    if (!skillInput.trim()) return;
    setSkills((prev) => [...new Set([skillInput.trim(), ...prev])]);
    setSkillInput("");
  };

  const handleRemoveSkill = (skill) => {
    setSkills((prev) => prev.filter((item) => item !== skill));
  };

  const handleAddCertification = () => {
    if (!certForm.title.trim() || !certForm.issuer.trim()) return;
    setCertifications((prev) => [...prev, certForm]);
    setCertForm({ title: "", issuer: "", skill: "" });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Student Portfolio</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">
                {profile.name}
              </h1>
              <p className="mt-3 max-w-3xl text-slate-300">{profile.headline}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/15"
                >
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 bg-slate-800/80 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-700/80"
                >
                  GitHub
                </a>
                <button
                  onClick={() => setIsEditing((value) => !value)}
                  className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  {isEditing ? "Close Profile Editor" : "Edit Profile"}
                </button>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:bg-slate-200"
            >
              Sign Out
            </button>
          </div>
        </header>

        <section className="grid gap-6 xl:grid-cols-[1.35fr_0.8fr] mb-8">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="grid gap-6 sm:grid-cols-2">
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Current Semester</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">{profile.semester}</h2>
              </article>
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">CGPA / Marks</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">{profile.cgpa}</h2>
              </article>
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">University</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">{profile.university}</h2>
              </article>
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">USN</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">{profile.usn}</h2>
              </article>
            </div>

            <div className="mt-8 space-y-6">
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
                <h3 className="text-xl font-semibold text-white">About Me</h3>
                <p className="mt-3 text-slate-300 leading-7">{profile.bio}</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
                <h3 className="text-xl font-semibold text-white">Campus Details</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">University</p>
                    <p className="mt-2 text-slate-200">{profile.university}</p>
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">USN</p>
                    <p className="mt-2 text-slate-200">{profile.usn}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Profile Builder</h2>
            <p className="mt-2 text-slate-400">Keep your student profile polished for recruiters and project proposals.</p>

            {isEditing && (
              <div className="mt-6 space-y-4">
                <input
                  className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  placeholder="Name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
                <input
                  className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  placeholder="Headline"
                  value={profile.headline}
                  onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                />
                <textarea
                  className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  rows={3}
                  placeholder="Short bio"
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="University"
                    value={profile.university}
                    onChange={(e) => setProfile({ ...profile, university: e.target.value })}
                  />
                  <input
                    className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="USN"
                    value={profile.usn}
                    onChange={(e) => setProfile({ ...profile, usn: e.target.value })}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="Semester"
                    value={profile.semester}
                    onChange={(e) => setProfile({ ...profile, semester: e.target.value })}
                  />
                  <input
                    className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="CGPA"
                    value={profile.cgpa}
                    onChange={(e) => setProfile({ ...profile, cgpa: e.target.value })}
                  />
                </div>
                <input
                  className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  placeholder="GitHub URL"
                  value={profile.github}
                  onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                />
                <input
                  className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  placeholder="LinkedIn URL"
                  value={profile.linkedin}
                  onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                />
              </div>
            )}

            <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/70 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Social Reach</p>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-200 transition hover:bg-slate-800"
                >
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-200 transition hover:bg-slate-800"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr] mb-8">
          <article className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Projects</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">Portfolio</h2>
              </div>
              <p className="text-sm text-slate-400">Link all projects with direct proposals for recruiters.</p>
            </div>

            <div className="mt-6 grid gap-6">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <h3 className="text-xl font-semibold text-white">Add a new project</h3>
                <div className="mt-5 grid gap-4">
                  <input
                    className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="Project Title"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  />
                  <textarea
                    className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="Project Description"
                    rows={4}
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  />
                  <input
                    className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="Tech Stack"
                    value={projectForm.techStack}
                    onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })}
                  />
                  <input
                    className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="Project Link (GitHub / Live Demo)"
                    value={projectForm.projectLink}
                    onChange={(e) => setProjectForm({ ...projectForm, projectLink: e.target.value })}
                  />
                  <button
                    onClick={handleAddProject}
                    className="w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                  >
                    Add Project
                  </button>
                </div>
              </div>

              {projects.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 text-slate-400">
                  No projects yet. Add your first portfolio item to make your profile recruiter-ready.
                </div>
              ) : (
                <div className="grid gap-6">
                  {projects.map((project) => (
                    <article
                      key={project.id}
                      className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-xl shadow-black/20 transition hover:-translate-y-1"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{project.techStack || "General"}</p>
                          <h3 className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
                        </div>
                        {project.projectLink ? (
                          <a
                            href={project.projectLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center rounded-full border border-cyan-500/25 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/20"
                          >
                            View Project
                          </a>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-400">
                            No link provided
                          </span>
                        )}
                      </div>
                      <p className="mt-4 text-slate-300 leading-7">{project.description}</p>
                      <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-400">
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{project.techStack || "Tech"}</span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Owned by {email}</span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </article>

          <aside className="space-y-6">
            <article className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <h2 className="text-2xl font-semibold text-white">Skills & Certifications</h2>
              <p className="mt-2 text-slate-400">Highlight your core strengths and recognized certificates.</p>

              <div className="mt-6 space-y-4">
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <div className="flex flex-wrap gap-3">
                    {skills.map((skill) => (
                      <button
                        key={skill}
                        onClick={() => handleRemoveSkill(skill)}
                        className="rounded-full border border-white/10 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/20"
                      >
                        {skill} ✕
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-3">
                    <input
                      className="min-w-0 flex-1 rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                      placeholder="Add a skill"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
                    />
                    <button
                      onClick={handleAddSkill}
                      className="rounded-full bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <h3 className="text-lg font-semibold text-white">Certifications</h3>
                  <div className="mt-4 space-y-3">
                    {certifications.map((cert, index) => (
                      <div key={index} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
                        <p className="font-semibold text-white">{cert.title}</p>
                        <p className="text-sm text-slate-400">{cert.skill} • {cert.issuer}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-3">
                    <input
                      className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                      placeholder="Certification Title"
                      value={certForm.title}
                      onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
                    />
                    <input
                      className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                      placeholder="Skill or Track"
                      value={certForm.skill}
                      onChange={(e) => setCertForm({ ...certForm, skill: e.target.value })}
                    />
                    <input
                      className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                      placeholder="Issuer"
                      value={certForm.issuer}
                      onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                    />
                    <button
                      onClick={handleAddCertification}
                      className="w-full rounded-full bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                      Add Certification
                    </button>
                  </div>
                </div>
              </div>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <h2 className="text-2xl font-semibold text-white">Professional Links</h2>
              <p className="mt-2 text-slate-400">Share your recruiter-ready profiles.</p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-3xl border border-white/10 bg-cyan-500/10 px-4 py-3 text-slate-100 transition hover:bg-cyan-500/20"
                >
                  LinkedIn Profile
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-3xl border border-white/10 bg-slate-800/80 px-4 py-3 text-slate-100 transition hover:bg-slate-700/80"
                >
                  GitHub Portfolio
                </a>
                <a
                  href={`mailto:${email}`}
                  className="rounded-3xl border border-white/10 bg-slate-800/80 px-4 py-3 text-slate-100 transition hover:bg-slate-700/80"
                >
                  Email for Proposals
                </a>
              </div>
            </article>
          </aside>
        </section>
      </div>
    </div>
  );
}
