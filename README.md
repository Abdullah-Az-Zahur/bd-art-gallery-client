# Art & Craft Store

The Art & Craft Store is a comprehensive e-commerce platform designed for artisans and craft enthusiasts. Built with a focus on user-friendly navigation and robust features, the website allows users to explore, showcase, and manage their craft items seamlessly.

## Core Features:

- **Navbar:** Includes the website logo, Home, All Art & Craft Items, Add Craft Item (protected route), My Art & Craft List (protected route), Login, and Register. Navbar items like Login, Register, and User Profile (displaying photoURL and displayName on hover) are conditionally rendered based on login status.
  
- **Login & Registration:** Secure password and email-based authentication with options for social login via Google, GitHub, or Facebook. Users can register with mandatory fields including Name, Email, photoURL, and password with password verification criteria.
  
- **Homepage:** Features a slider/banner for promotions and announcements, a section showcasing crafted items, Art & Craft Categories, and a footer.
  
- **Craft Items Section:** Displays crafted items with detailed cards, including a "View Details" button redirecting to the item's detail page.
  
- **Add Craft Item Page:** Protected route for adding new craft items to the database using CRUD operations.
  
- **All Art & Craft Items Page:** Lists all craft items from the database with detailed information and a "View Details" button for each item.
  
- **View Details Page:** Protected route displaying comprehensive details of each craft item with options for update and deletion (CRUD operations).
  
- **My Art & Craft List:** Protected route displaying only items added by the logged-in user, enabling management and updates of their crafted items.

## Technologies Used:

- **Frontend:** React.js for dynamic user interface components.
  
- **Backend:** Node.js, Express.js for server-side logic and API endpoints.
  
- **Database:** MongoDB for storing craft item data.
  
- **Authentication:** JWT (JSON Web Tokens) for secure user sessions.
  
- **UI/UX:** Utilizes responsive design principles and a user-friendly interface for seamless navigation and interaction.

## Live Site:

[BD Art Gallery](https://bd-art-gallery.firebaseapp.com/)

---

This website is designed to cater to artisans looking to showcase their work and enthusiasts interested in purchasing unique art and craft items. It leverages modern technologies and best practices to provide a secure and enjoyable user experience.
# BD Art Gallery

A React and Vite gallery for discovering and sharing artwork. The frontend is deployed on Vercel, the API is an Express Vercel deployment, and artwork and accounts are stored in MongoDB Atlas.

## Local development

1. Install frontend dependencies with `npm install`.
2. Create `.env.local` with:

   ```dotenv
   VITE_API_URL=https://bd-art-gallery-server.vercel.app
   VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id
   ```

3. Run `npm run dev`.

The server repository needs `DB_USER`, `DB_PASS`, `GOOGLE_CLIENT_ID`, `AUTH_JWT_SECRET` (at least 32 characters), and `CLIENT_ORIGIN`. Image upload also requires `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and `CLOUDINARY_UPLOAD_PRESET`. Keep Cloudinary credentials in the server `.env`, never in the frontend `.env.local` or any `VITE_` variable. `CLIENT_ORIGIN` is the deployed client URL; for local development it can include `http://localhost:5173`. Never commit `.env` files.

## Vercel deployment

### Frontend

- Import the client repository in Vercel with the Vite defaults (`npm run build`, output directory `dist`).
- Set `VITE_API_URL` to the server's production URL and `VITE_GOOGLE_CLIENT_ID` to the Google OAuth **Web application** client ID.
- Add both `http://localhost:5173` and the production frontend origin to the OAuth client’s authorized JavaScript origins.
- The included `vercel.json` sends app routes to `index.html`, so refreshing a nested route works.

### API

- Import the server repository separately; its `vercel.json` routes requests to the Express function.
- Configure `DB_USER`, `DB_PASS`, `GOOGLE_CLIENT_ID`, `AUTH_JWT_SECRET`, and `CLIENT_ORIGIN` in Vercel project settings. Use a newly generated, private random value for `AUTH_JWT_SECRET`; do not reuse a Google client ID or database password.
- Use a Vercel Node.js runtime of 20.19 or newer.
- Redeploy the API, then redeploy the frontend if its API URL changed.

The API keeps public artwork reads and requires a signed-in account for creating, editing, deleting, and viewing personal artwork. Email/password accounts use hashed passwords; Google ID tokens are verified by the API before a session is issued.

Artwork uploads request a short-lived signature from the authenticated API and upload directly to Cloudinary. Configure the Cloudinary upload preset as a **signed** preset and set its allowed formats and maximum file size in the Cloudinary console. The gallery accepts JPG, PNG, or WebP files up to 10 MB.

## Account migration note

Firebase Authentication has been removed from the client. Firebase accounts and passwords are not copied into MongoDB; existing users need to create a new account or sign in with Google using the same verified email. Existing artwork records remain in the current MongoDB collection.

Remove the old Firebase `VITE_` variables from Vercel project settings; the client no longer reads them.
