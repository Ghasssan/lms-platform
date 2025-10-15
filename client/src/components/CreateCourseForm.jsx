import React, { useState } from 'react';
import axios from 'axios';

// This is a simplified component. In a real app, you'd have more robust state management and UI components.
const CreateCourseForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [modules, setModules] = useState([{ title: '', description: '', contents: [{ title: '', contentType: 'video', url: '' }] }]);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);


    // --- Module Handlers ---
    const handleAddModule = () => {
        setModules([...modules, { title: '', description: '', contents: [{ title: '', contentType: 'video', url: '' }] }]);
    };

    const handleModuleChange = (index, event) => {
        const newModules = [...modules];
        newModules[index][event.target.name] = event.target.value;
        setModules(newModules);
    };
    
    const handleRemoveModule = (index) => {
        const newModules = modules.filter((_, i) => i !== index);
        setModules(newModules);
    };

    // --- Content (Lesson) Handlers ---
    const handleAddContent = (moduleIndex) => {
        const newModules = [...modules];
        newModules[moduleIndex].contents.push({ title: '', contentType: 'video', url: '' });
        setModules(newModules);
    };

    const handleContentChange = (moduleIndex, contentIndex, event) => {
        const newModules = [...modules];
        newModules[moduleIndex].contents[contentIndex][event.target.name] = event.target.value;
        setModules(newModules);
    };
    
    const handleRemoveContent = (moduleIndex, contentIndex) => {
        const newModules = [...modules];
        newModules[moduleIndex].contents = newModules[moduleIndex].contents.filter((_, i) => i !== contentIndex);
        setModules(newModules);
    };


    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsLoading(true);
        setMessage('');

        try {
            const courseData = { title, description, modules };
            // In a real app, the base URL would be in an environment variable
            const response = await axios.post('/api/courses', courseData);
            
            setMessage(`Success! Course "${response.data.title}" created.`);
            // Reset form
            setTitle('');
            setDescription('');
            setModules([{ title: '', description: '', contents: [{ title: '', contentType: 'video', url: '' }] }]);
        } catch (error) {
            setMessage(error.response?.data?.message || 'An error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    // Note: Inline styles are used for simplicity. Use CSS classes in a real project.
    return (
        <div style={{ maxWidth: '800px', margin: 'auto', padding: '20px', fontFamily: 'sans-serif' }}>
            <h2>Create New Course</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label>Course Title</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: '100%', padding: '8px' }}/>
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label>Course Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} required style={{ width: '100%', padding: '8px', minHeight: '80px' }}></textarea>
                </div>

                <hr style={{ margin: '20px 0' }}/>
                <h3>Modules</h3>
                {modules.map((module, moduleIndex) => (
                    <div key={moduleIndex} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '5px' }}>
                         <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                            <h4>Module {moduleIndex + 1}</h4>
                            <button type="button" onClick={() => handleRemoveModule(moduleIndex)} style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Remove Module</button>
                        </div>
                        <input type="text" name="title" placeholder="Module Title" value={module.title} onChange={(e) => handleModuleChange(moduleIndex, e)} required style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                        <textarea name="description" placeholder="Module Description" value={module.description} onChange={(e) => handleModuleChange(moduleIndex, e)} style={{ width: '100%', padding: '8px', marginBottom: '10px' }}></textarea>
                        
                        <h5>Contents (Lessons)</h5>
                        {module.contents.map((content, contentIndex) => (
                             <div key={contentIndex} style={{ border: '1px solid #eee', padding: '10px', marginBottom: '10px', borderRadius: '5px' }}>
                                 <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                    <p>Lesson {contentIndex + 1}</p>
                                    <button type="button" onClick={() => handleRemoveContent(moduleIndex, contentIndex)} style={{ background: '#f5f5f5', border: '1px solid #ddd', padding: '3px 8px', cursor: 'pointer' }}>Remove Lesson</button>
                                </div>
                                <input type="text" name="title" placeholder="Lesson Title" value={content.title} onChange={(e) => handleContentChange(moduleIndex, contentIndex, e)} required style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
                                <select name="contentType" value={content.contentType} onChange={(e) => handleContentChange(moduleIndex, contentIndex, e)} style={{ width: '100%', padding: '8px', marginBottom: '10px' }}>
                                    <option value="video">Video URL</option>
                                    <option value="file">File URL (e.g., S3 Link)</option>
                                    <option value="link">External Link</option>
                                </select>
                                <input type="url" name="url" placeholder="Content URL" value={content.url} onChange={(e) => handleContentChange(moduleIndex, contentIndex, e)} required style={{ width: '100%', padding: '8px' }}/>
                             </div>
                        ))}
                        <button type="button" onClick={() => handleAddContent(moduleIndex)} style={{ marginTop: '10px' }}>+ Add Lesson</button>
                    </div>
                ))}
                <button type="button" onClick={handleAddModule}>+ Add Module</button>
                
                <hr style={{ margin: '20px 0' }}/>
                <button type="submit" disabled={isLoading} style={{ width: '100%', padding: '12px', background: '#007bff', color: 'white', border: 'none', fontSize: '16px', cursor: 'pointer' }}>
                    {isLoading ? 'Creating...' : 'Create Course'}
                </button>
                {message && <p style={{ marginTop: '15px', color: message.startsWith('Success') ? 'green' : 'red' }}>{message}</p>}
            </form>
        </div>
    );
};

export default CreateCourseForm;
