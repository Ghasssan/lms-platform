# **Deployment & Troubleshooting Report: MERN Stack LMS Platform**

Date: October 15, 2025  
Project: MERN Stack Learning Management System (LMS)  
Objective: Deploy a functional MVP of the LMS platform on an Ubuntu Server virtual machine for testing and validation.

### **Executive Summary**

This report details the end-to-end process of deploying a MERN (MongoDB, Express.js, React, Node.js) stack application onto a newly provisioned Ubuntu Server 22.04 LTS virtual machine. The project was a success, resulting in a live, functional admin dashboard accessible on the local network.

The deployment involved five key phases: server setup, application stack installation, code deployment, configuration of both backend and frontend services, and a critical troubleshooting phase. We encountered and resolved significant real-world challenges, including Linux file system permissions, deep-seated Node.js dependency conflicts, and a complex process manager environment mismatch. These obstacles provided valuable insights into production-level server management.

### **Phase 1: Server Provisioning and Environment Setup**

The foundation of the project was a clean server environment.

1. **Virtual Machine Creation:** A virtual machine was created using VirtualBox, allocated with 2 CPU cores, 2048 MB of RAM, and a 25 GB dynamically allocated hard disk.  
2. **Operating System Installation:** Ubuntu Server 22.04 LTS was installed from an .iso file. The LTS version was chosen for its stability and long-term security support.  
3. **Network Configuration:** The VM's network adapter was switched from NAT to **Bridged Adapter**. This was a crucial step that assigned the VM its own IP address on the local network, making it directly accessible from the host machine for testing.

### **Phase 2: Core Application Stack Installation**

With the OS running, we installed the necessary software for the MERN stack.

1. **System Dependencies:** We installed Git for version control and updated all system packages.  
2. **Node.js Environment:** We installed **Node Version Manager (nvm)**, a critical tool that allowed us to easily manage and switch between different Node.js versions. We initially installed the latest version available (v22).  
3. **Database Installation:** MongoDB Community Edition was installed by adding its official repository to the system. The mongod service was started and enabled to ensure the database runs automatically on server boot.  
4. **Web Server Installation:** Nginx was installed to act as our reverse proxy and to serve the static frontend files. We configured the server's firewall (ufw) to allow HTTP traffic.

### **Phase 3: Application Code Deployment**

To move the application code from concept to the server, we followed a standard Git workflow.

1. **Local Project Setup:** The project was structured locally with client and server directories.  
2. **Version Control:** The local project was initialized as a Git repository and pushed to a remote repository on GitHub.  
3. **Server-Side Cloning:** The project was cloned from the GitHub repository onto the virtual machine using the git clone command.

### **Phase 4: Backend & Frontend Configuration**

This phase involved building the application on the server.

1. **Backend Setup:**  
   * Project dependencies (express, mongoose) were installed via npm install.  
   * **PM2**, a powerful process manager for Node.js, was installed globally to keep the server running continuously and manage logs.  
   * A server.js file was created to serve as the application's entry point, connecting to MongoDB and defining API routes.  
   * The server was launched with pm2 start server.js.  
2. **Frontend Setup:**  
   * React dependencies (react, react-scripts, axios) were installed.  
   * The React application was compiled into an optimized, static set of files using the **npm run build** command. This created a build directory ready for production.  
3. **Nginx Configuration:**  
   * A new Nginx server block was created. It was configured to serve the static files from the React build directory and to act as a **reverse proxy**, forwarding any requests destined for the API (i.e., paths starting with /api) to the backend Node.js server running on port 5000\.

### **Phase 5: Critical Troubleshooting and Resolution**

Upon initial deployment, the application was non-functional. We systematically diagnosed and resolved a series of cascading errors.

* **Obstacle 1: 500 Internal Server Error on Page Load**  
  * **Diagnosis:** The Nginx error log (/var/log/nginx/error.log) revealed a **"(13: Permission denied)"** error. The Nginx user (www-data) was blocked from accessing the project files, which were located inside the /home/ubuntu user's protected directory.  
  * **Resolution:** The entire project folder was moved to the standard web directory, /var/www/html/. The Nginx configuration was updated to reflect the new path, and file ownership was correctly reassigned to the www-data user.  
* **Obstacle 2: Backend Crash on Form Submission**  
  * **Diagnosis:** Upon submitting the "Create Course" form, the backend crashed. The pm2 logs showed a fatal error: **Error: Cannot find module 'encoding'**. This pointed to a deep incompatibility between the brand-new Node.js v22 and an older, critical dependency used by Express.  
  * **Resolution:** We used nvm to switch the server's environment from the unstable Node.js v22 to the stable Long-Term Support (LTS) version, **v20.19.5**.  
* **Obstacle 3: PM2 Environment Mismatch**  
  * **Diagnosis:** Despite switching Node versions, the backend error persisted. Further investigation of the logs revealed that the main PM2 daemon was still "stuck" running on the old, problematic v22 environment. The pm2 restart command was not sufficient to update the daemon's runtime.  
  * **Resolution:** We performed a **hard reset of the PM2 daemon**. We used pm2 delete server and pm2 kill to completely stop all related processes. We then restarted the application with pm2 start server.js, which forced PM2 to launch a new daemon using the correct, active Node.js v20 environment.

### **Conclusion**

The deployment was a success. We methodically built a production-like server environment from the ground up and overcame significant, real-world deployment challenges. The LMS platform is now fully operational on the virtual machine, with the core "Create Course" functionality validated from the user interface through to the database. The system is now a stable foundation for continued development.