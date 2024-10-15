# DECS Project Management Tool

## Project Overview
The **DECS Project Management Tool** is a comprehensive software solution developed by **DECS Co.** to modernize project management practices by adopting the **Agile methodology**, specifically the **Scrum framework**. This tool helps companies transition from traditional paper-based systems to a digital, efficient, and cost-effective platform that enhances workflow efficiency, team collaboration, and task management.

## Project Vision
Our vision is to deliver a **user-friendly**, **affordable**, and **scalable** project management tool that enables teams to manage projects with ease. With a focus on **Agile** and **Scrum** methodologies, the DECS Project Management Tool is designed for:
- **Product Backlog Management**
- **Task Assignment and Tracking**
- **Sprint Planning**
- **Transparent Team Collaboration**

This tool is perfect for businesses seeking to streamline their project management processes and improve team productivity.

## Our DECS Co. Team
- **Er Jun Yet**  
  *Product Owner*  
  - Role: Frontend Developer 
  - Email: jerr0005@student.monash.edu  
  - Phone: +60 17 891 1531

- **Irdeena Ixora Ismas**  
  *Scrum Master*  
  - Role: Frontend Developer 
  - Email: imoh0022@student.monash.edu  
  - Phone: +60 19 206 2757

- **Chung Su Suen**  
  *UI/UX Specialist*  
  - Role: Frontend Developer
  - Email: schu0099@student.monash.edu  
  - Phone: +60 16 447 3557

- **Dylan Wong Zhen Ning**  
  *Technical Specialist* 
  - Role: Database Manager  
  - Email: dwon0028@student.monash.edu  
  - Phone: +60 14 395 1733

- **Boo Yeu Rou**  
  *QA/QC Specialist*  
  - Role: Backend Developer
  - Email: yboo0003@student.monash.edu  
  - Phone: +60 16 721 1860

## Sprint 1 Goal: Product Backlog Page
In **Sprint 1**, our focus is on developing the **Product Backlog Page**. This crucial feature empowers users to:
- **Add, View, Save, Edit and Delete tasks** with ease.
- **Sort and Filter tasks** for better prioritization and task management.
- Display tasks in a **dynamic card layout**, improving visibility and control over project tasks.

This is the foundational feature of our tool, marking the first step toward building a robust project management platform.

## Sprint 2 Goal 1: Sprint Backlog Page
In **Sprint 2**, one of our focus is on developing the **Sprint Backlog Page**. This crucial feature empowers users to:
- **Create, View, Save, Edit and Delete sprints** with ease.
- **Manually start and end sprints** for better control over workflow and coordination of resources.
- Display the sprint backlog and product backlog **side-by-side** configuration and enable **drag and drop** task cards from product backlog to sprint backlog, vice versa, enhancing efficient task allocation and sprint organization.
- Display sprints information in a **list layout**, providing a clear and structured format and also enhancing accessibility for user.
- Display as a **default landing page**, optimizing user navigation and facilitating immediate access to essential project details.

This is also the foundational feature of our tool, marking the second step towards building a robust project management platform.

## Sprint 2 Goal 2: Kanban Board Page
Furthermore, in **Sprint 2** our concentrate also on developing a comprehensive **Kanban Board Page**. This serve as a visual representation of the tasks workflow through:
- Three stages in total to enable real-time tracking of task, **TO-DO**, **IN PROGRESS** and **DONE**.
- **Drag and drop** functionality when managing task progress within different stages.

This is a critical feature of our tool, establishing a solid base for the continued expansion and enhancement of our project management platform.

## Sprint 2 Goal 3: Login Page
In addition, in **Sprint 2** our initiative will also be developing a secure and user-friendly **Login Page**. This serve as a robust access control for our platform by:
- Require user to key in their **username** and **password**.
- Provide **security questions** as an altenative method for user who accidentally forgot their user details.

## Sprint 2 Goal 4: Product Backlog Page Refinement
Lastly, in **Sprint 2**, our focus will encompass the **refinement of Product Backlog Page** while concurrently advancing the initiatives and tasks that was transitioned from the preceding sprint.
- **Refactor the existing codebase** to conform to the React framework, with the aim of optimizing the development workflow and ensuring    long-term scalability.

## How to Run the Project

### 1. Navigate to the Relative Path
To run the development server, change directory to the relative path by running either of these two commands:</br>
1. localStorage version (demonstrated in sprint review)
```bash
cd decsco_tool_local
```
2. Database version (requires database server to be running)
```bash
cd decsco_tool_local
```
### 2. Install Dependencies
Make sure you have **Node.js** installed. Then run the following command to install the necessary packages:
```bash
npm install
```
### 3. Run the Development Server
To start the development server and view the project locally, run the following command:
```bash
npm run dev
```
The development server will start, and you can access the application in your browser at http://localhost:5173/.

## How to Run the Database server
### 1. Set up the PostgreSQL database
Make sure you have **PostgreSQL** and **pgAdmin4** installed.<br/>
To set up the database, execute the schema instructions in the projectmanager_db.sql schema file located in the decsco_server folder:<br/>
1. Open pgAdmin4, select postgres in the Object Explorer and open the PSQL terminal.<br/>
2. Run the CREATE DATABASE command in the schema file<br/>
3. Navigate to the newly created database using the following command:
```bash
\c project_manager
```
4. Run the CREATE TABLE and ALTER commands<br/>
5. Run the INSERT INTO commands

### 2. Set up the database server
Add your PostgreSQL credentials and settings to the database.js file in the decsco_server folder

### 3. Navigate to the Relative Path
To run the database server, change directory to the relative path by running the command:
```bash
cd decsco_server
```

### 4. Install Dependencies
Make sure you have **Node.js** installed. Then run the following command to install the necessary packages:
```bash
npm install
```

### 4. Run the database server
To start the database server and connect it to the application, run the following command:
```bash
node server.js
```
The database server will start and will automatically be connected to the application

## Client Information
- **Client**: Ms. Kamalahshunee K Velautham
- **Company**: MY CITY Company, Sunway City, Malaysia
- **Email**: Kamalahshunee.KVelautham@monash.edu

## Key Features
The DECS Project Management Tool will include the following main features:

- **Product Backlog Management  [COMPLETION: 100%]**
  - Task creation, editing, deletion, and prioritization with tags and filters.
- **Sprint Board                [COMPLETION: 100%]**
  - Management of sprint planning, sprint names, dates, and Kanban board integration.
- **Team Board                  [COMPLETION: 0%]**
  - Team management, including task assignments and team effort monitoring.
- **User Access Management      [COMPLETION: 0%]**
  - Differentiated access levels for staff and administrators.

## Technical Stack
This project is built using the PERN stack, which consists of:
- **PostgreSQL** (Database)
- **Express.js** (Backend Framework)
- **React.js** (Frontend Framework)
- **Node.js** (Runtime Environment)

## Contact Information
For any further queries or support, please reach out to any of the DECS Co. members through their respective emails listed above.



