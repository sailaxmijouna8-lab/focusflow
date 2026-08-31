# FocusFlow

FocusFlow is a lightweight student task planner built as a simple web application.

## AWS deployment
Recommended: deploy the project with **AWS Amplify Hosting**. The app is a static frontend and does not require a server or database.

### Quick deployment
1. Create a GitHub repository and upload `index.html`, `style.css`, and `app.js`.
2. In AWS, open Amplify.
3. Choose **Host web app** and connect the GitHub repository.
4. Select the repository and branch.
5. Use the default build settings for a plain static site if prompted.
6. Deploy and copy the generated public app URL.

## Features
- Add tasks
- Choose High/Medium/Low priority
- Mark tasks complete
- Delete tasks
- Clear completed tasks
- Saves tasks in the browser with localStorage

## Architecture
User browser → AWS Amplify Hosting → FocusFlow static files

#application
