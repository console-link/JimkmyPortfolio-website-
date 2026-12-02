# Publishing projects

The portfolio now has a private project editor at `/admin`. Add, update, publish, and remove project entries there; you no longer need to edit HTML to create a project post.

## Set up the editor

Follow the Supabase setup in [`README.md`](./README.md):

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql).
2. Create an editor user, disable public sign-ups, and set its trusted app metadata to `{"role":"admin"}`.
3. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` before building the Vite app.

The schema enables row-level security: visitors can read published projects, and only the admin role can change project records or upload images.

## Add a project

1. Sign in at `/admin`.
2. Enter a title, short description, and category.
3. Add project details and technologies. Optionally add an image URL or upload an image, plus live-project and source-code links.
4. Choose whether to publish immediately or save a draft. Use **Feature this project first** to highlight it on the portfolio.
5. Save the project. Published entries appear in the Projects section without a code edit or redeploy.

The original project write-ups remain available from the **Project archive** at `/Blog.html`. Vite copies that archive and its images into `dist/` during production builds.
