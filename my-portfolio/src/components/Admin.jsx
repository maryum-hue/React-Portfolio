import React, { useState, useEffect } from "react";
import "../styles/Admin.css";
import { db, storage, auth } from "../config/Firebase";
import { 
  collection, addDoc, deleteDoc, doc, serverTimestamp, query, orderBy, onSnapshot 
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { updatePassword, signInWithEmailAndPassword } from "firebase/auth";

const Admin = () => {
  // --- Projects state ---
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [imgFile, setImgFile] = useState(null);
  const [link, setLink] = useState("");

  // --- Clients state ---
  const [clients, setClients] = useState([]);
  const [clientName, setClientName] = useState("");
  const [clientRole, setClientRole] = useState("");
  const [clientTestimonial, setClientTestimonial] = useState("");
  const [clientImageFile, setClientImageFile] = useState(null);
  const [clientProject, setClientProject] = useState("");

  // --- Skills state ---
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState("");

  // --- Admin password ---
  const [newPassword, setNewPassword] = useState("");

  // --- Loading states ---
  const [loading, setLoading] = useState({
    projects: false,
    clients: false,
    skills: false,
    password: false
  });

  // --- Collection references ---
  const projectsCollection = collection(db, "projects");
  const clientsCollection = collection(db, "clients");
  const skillsCollection = collection(db, "skills");

  // --- Fetch Projects ---
  useEffect(() => {
    const q = query(projectsCollection, orderBy("createdAt", "desc"));
    return onSnapshot(q, snapshot => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
  }, []);

  // --- Fetch Clients ---
  useEffect(() => {
    const q = query(clientsCollection, orderBy("createdAt", "desc"));
    return onSnapshot(q, snapshot => {
      setClients(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
  }, []);

  // --- Fetch Skills ---
  useEffect(() => {
    const q = query(skillsCollection, orderBy("createdAt", "desc"));
    return onSnapshot(q, snapshot => {
      setSkills(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
  }, []);

  // --- Upload file and get URL ---
  const uploadFile = async (file, path) => {
    if (!file) return "";
    try {
      const storageRef = ref(storage, path);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      return url;
    } catch (error) {
      console.error("Error uploading file:", error);
      return "";
    }
  };

  // --- Add Project ---
  const addProject = async () => {
    if (!title || !desc) {
      alert("Please fill title & description");
      return;
    }

    setLoading({...loading, projects: true});
    
    try {
   let uploadedUrl = link; // use URL by default
if (imgFile) {
  const fileName = `${Date.now()}-${imgFile.name}`;
  uploadedUrl = await uploadFile(imgFile, `projects/${fileName}`);
}

      
      await addDoc(projectsCollection, { 
        title, 
        description: desc, 
        image: uploadedUrl, 
        link, 
        createdAt: serverTimestamp() 
      });

      // Reset fields
      setTitle(""); 
      setDesc(""); 
      setImgFile(null); 
      setLink("");
      
      alert("Project added successfully!");
    } catch (err) {
      console.error("Error adding project:", err);
      alert("Error adding project: " + err.message);
    } finally {
      setLoading({...loading, projects: false});
    }
  };

  // --- Add Client ---
  const addClient = async () => {
    if (!clientName || !clientTestimonial) {
      alert("Please fill name & testimonial");
      return;
    }

    setLoading({...loading, clients: true});
    
    try {
 let uploadedUrl = clientProject; // use URL if no file
if (clientImageFile) {
  const fileName = `${Date.now()}-${clientImageFile.name}`;
  uploadedUrl = await uploadFile(clientImageFile, `clients/${fileName}`);
}


      await addDoc(clientsCollection, { 
        name: clientName, 
        role: clientRole, 
        testimonial: clientTestimonial, 
        image: uploadedUrl, 
        project: clientProject, 
        createdAt: serverTimestamp() 
      });

      // Reset fields
      setClientName(""); 
      setClientRole(""); 
      setClientTestimonial(""); 
      setClientImageFile(null); 
      setClientProject("");
      
      alert("Client added successfully!");
    } catch(err) { 
      console.error(err);
      alert("Error adding client: " + err.message);
    } finally {
      setLoading({...loading, clients: false});
    }
  };

  // --- Add Skill ---
  const addSkill = async () => {
    if (!newSkill) {
      alert("Enter a skill name");
      return;
    }
    
    setLoading({...loading, skills: true});
    
    try {
      await addDoc(skillsCollection, { 
        name: newSkill, 
        createdAt: serverTimestamp() 
      });
      setNewSkill("");
      alert("Skill added successfully!");
    } catch(err) { 
      console.error(err);
      alert("Error adding skill: " + err.message);
    } finally {
      setLoading({...loading, skills: false});
    }
  };

  // --- Delete functions ---
  const deleteDocById = async (col, id) => {
    if (!window.confirm("Are you sure you want to delete this?")) return;
    
    try { 
      await deleteDoc(doc(db, col, id));
      alert("Deleted successfully!");
    } catch(err) { 
      console.error(err);
      alert("Error deleting: " + err.message);
    }
  };

  // --- Change Password ---
  const handlePasswordChange = async () => {
    if (!newPassword) {
      alert("Enter new password");
      return;
    }
    
    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }
    
    setLoading({...loading, password: true});
    
    const user = auth.currentUser;
    if (!user) {
      alert("Login required");
      setLoading({...loading, password: false});
      return;
    }

    try {
      await updatePassword(user, newPassword);
      alert("Password updated successfully!");
      setNewPassword("");
    } catch(err) {
      console.error("Password update error:", err);
      if (err.code === "auth/requires-recent-login") {
        const email = user.email;
        const pwd = prompt("Re-enter your current password to continue:");
        if (!pwd) {
          setLoading({...loading, password: false});
          return;
        }
        try {
          await signInWithEmailAndPassword(auth, email, pwd);
          await updatePassword(auth.currentUser, newPassword);
          alert("Password updated successfully!");
          setNewPassword("");
        } catch (reAuthError) {
          alert("Re-authentication failed: " + reAuthError.message);
        }
      } else {
        alert("Error updating password: " + err.message);
      }
    } finally {
      setLoading({...loading, password: false});
    }
  };

  return (
    <div className="admin-container" style={{ padding: '20px', background: '#3c0880', minHeight: '100vh', color: '#fff' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px', background: 'linear-gradient(-100deg,#a929ba,#f5d751,#e708c9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'gradientShift 3s ease infinite' }}>
        Admin Panel
      </h1>

      {/* Change Password */}
      <div style={{ marginBottom: '40px', background: '#1a0430', padding: '20px', borderRadius: '10px' }}>
        <h2>Change Password</h2>
        <input 
          type="password" 
          placeholder="New Password (min 6 characters)" 
          value={newPassword} 
          onChange={e => setNewPassword(e.target.value)}
          style={{ padding:'10px', borderRadius:'8px', width:'250px', marginRight:'10px', border:'none', outline:'none' }} 
        />
        <button 
          onClick={handlePasswordChange} 
          disabled={loading.password}
          style={{ 
            padding:'10px 15px', 
            borderRadius:'8px', 
            border:'none', 
            background: loading.password ? '#999' : 'linear-gradient(-100deg,#a929ba,#f5d751,#e708c9)', 
            cursor: loading.password ? 'not-allowed' : 'pointer', 
            fontWeight:'bold', 
            backgroundSize:'300% 300%', 
            animation: loading.password ? 'none' : 'gradientShift 3s ease infinite' 
          }}
        >
          {loading.password ? 'Updating...' : 'Update Password'}
        </button>
      </div>

      {/* Projects Section */}
      <div className="admin-section" style={{ background: '#1a0430', padding: '30px', borderRadius:'10px', marginBottom:'30px' }}>
        <h2>Add Project</h2>
        <input 
          type="text" 
          placeholder="Project Title" 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
        />
        <input 
          type="text" 
          placeholder="Project Description" 
          value={desc} 
          onChange={e => setDesc(e.target.value)}
          style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
        />
        
        {/* Drag & Drop for Project Image */}
        <div
          style={{ border:'2px dashed #667eea', padding:'20px', borderRadius:'10px', marginBottom:'10px', cursor:'pointer' }}
          onDrop={e => { 
            e.preventDefault(); 
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
              setImgFile(e.dataTransfer.files[0]);
            }
          }}
          onDragOver={e => e.preventDefault()}
        >
          {imgFile ? (
            <p>Selected: {imgFile.name}</p>
          ) : (
            <p>Drag & Drop Project Image here</p>
          )}
        </div>
        {/* Project Image */}
<div
  style={{
    border: '2px dashed #667eea',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '10px',
    cursor: 'pointer'
  }}
  onDrop={e => { 
    e.preventDefault(); 
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setImgFile(e.dataTransfer.files[0]);
      setLink(""); // Clear any previous URL input
    }
  }}
  onDragOver={e => e.preventDefault()}
>
  {imgFile ? (
    <p>Selected File: {imgFile.name}</p>
  ) : (
    <p>Drag & Drop Project Image here</p>
  )}
</div>

{/* Or paste URL */}
<input
  type="text"
  placeholder="Or paste image URL"
  value={link}
  onChange={e => {
    setLink(e.target.value);
    setImgFile(null); // Clear any uploaded file
  }}
  style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
/>

        <input 
          type="text" 
          placeholder="Project Link" 
          value={link} 
          onChange={e => setLink(e.target.value)}
          style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
        />
        <button 
          onClick={addProject} 
          disabled={loading.projects}
          style={{ 
            padding:'10px 20px', 
            borderRadius:'8px', 
            border:'none', 
            background: loading.projects ? '#999' : '#667eea', 
            color:'white', 
            cursor: loading.projects ? 'not-allowed' : 'pointer', 
            fontWeight:'bold' 
          }}
        >
          {loading.projects ? 'Adding...' : 'Add Project'}
        </button>
      </div>

      {/* Clients Section */}
      <div className="admin-section" style={{ background: '#1a0430', padding: '30px', borderRadius:'10px', marginBottom:'30px' }}>
        <h2>Add Client</h2>
        <input 
          type="text" 
          placeholder="Client Name" 
          value={clientName} 
          onChange={e => setClientName(e.target.value)}
          style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
        />
        <input 
          type="text" 
          placeholder="Role" 
          value={clientRole} 
          onChange={e => setClientRole(e.target.value)}
          style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
        />
        <input 
          type="text" 
          placeholder="Testimonial" 
          value={clientTestimonial} 
          onChange={e => setClientTestimonial(e.target.value)}
          style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
        />
        
        {/* Drag & Drop for Client Image - CORRECTED */}
        <div
          style={{ border:'2px dashed #667eea', padding:'20px', borderRadius:'10px', marginBottom:'10px', cursor:'pointer' }}
          onDrop={e => { 
            e.preventDefault(); 
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
              setClientImageFile(e.dataTransfer.files[0]);
            }
          }}
          onDragOver={e => e.preventDefault()}
        >
          {clientImageFile ? (
            <p>Selected: {clientImageFile.name}</p>
          ) : (
            <p>Drag & Drop Client Image here</p>
          )}
        </div>
        {/* Client Image */}
<div
  style={{
    border:'2px dashed #667eea',
    padding:'20px',
    borderRadius:'10px',
    marginBottom:'10px',
    cursor:'pointer'
  }}
  onDrop={e => { 
    e.preventDefault(); 
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setClientImageFile(e.dataTransfer.files[0]);
      setClientProject(""); // optional: clear URL input if used
    }
  }}
  onDragOver={e => e.preventDefault()}
>
  {clientImageFile ? (
    <p>Selected File: {clientImageFile.name}</p>
  ) : (
    <p>Drag & Drop Client Image here</p>
  )}
</div>

{/* Or paste URL */}
<input
  type="text"
  placeholder="Or paste client image URL"
  value={clientProject}
  onChange={e => {
    setClientProject(e.target.value);
    setClientImageFile(null);
  }}
  style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
/>

        <input 
          type="text" 
          placeholder="Project Name" 
          value={clientProject} 
          onChange={e => setClientProject(e.target.value)}
          style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
        />
        <button 
          onClick={addClient} 
          disabled={loading.clients}
          style={{ 
            padding:'10px 20px', 
            borderRadius:'8px', 
            border:'none', 
            background: loading.clients ? '#999' : '#667eea', 
            color:'white', 
            cursor: loading.clients ? 'not-allowed' : 'pointer', 
            fontWeight:'bold' 
          }}
        >
          {loading.clients ? 'Adding...' : 'Add Client'}
        </button>
      </div>

      {/* Skills Section */}
      <div className="admin-section" style={{ background: '#1a0430', padding: '30px', borderRadius:'10px' }}>
        <h2>Add Skill</h2>
        <input 
          type="text" 
          placeholder="Skill Name" 
          value={newSkill} 
          onChange={e => setNewSkill(e.target.value)}
          style={{ padding:'10px', borderRadius:'8px', width:'100%', marginBottom:'10px', border:'none', outline:'none' }}
        />
        <button 
          onClick={addSkill} 
          disabled={loading.skills}
          style={{ 
            padding:'10px 20px', 
            borderRadius:'8px', 
            border:'none', 
            background: loading.skills ? '#999' : '#667eea', 
            color:'white', 
            cursor: loading.skills ? 'not-allowed' : 'pointer', 
            fontWeight:'bold' 
          }}
        >
          {loading.skills ? 'Adding...' : 'Add Skill'}
        </button>
      </div>

      {/* Display Existing Data (for debugging) */}
      <div style={{ marginTop: '40px', background: '#1a0430', padding: '20px', borderRadius: '10px' }}>
        <h2>Current Data (Debug)</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
          <div>
            <h3>Projects: {projects.length}</h3>
            {projects.map(p => (
              <div key={p.id} style={{ background: '#2a0b50', padding: '10px', margin: '5px', borderRadius: '5px' }}>
                <p>{p.title}</p>
                <button 
                  onClick={() => deleteDocById("projects", p.id)}
                  style={{ padding: '5px 10px', background: 'red', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
          <div>
            <h3>Clients: {clients.length}</h3>
            {clients.map(c => (
              <div key={c.id} style={{ background: '#2a0b50', padding: '10px', margin: '5px', borderRadius: '5px' }}>
                <p>{c.name}</p>
                <button 
                  onClick={() => deleteDocById("clients", c.id)}
                  style={{ padding: '5px 10px', background: 'red', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
          <div>
            <h3>Skills: {skills.length}</h3>
            {skills.map(s => (
              <div key={s.id} style={{ background: '#2a0b50', padding: '10px', margin: '5px', borderRadius: '5px' }}>
                <p>{s.name}</p>
                <button 
                  onClick={() => deleteDocById("skills", s.id)}
                  style={{ padding: '5px 10px', background: 'red', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;