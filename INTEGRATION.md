# Install Step 10 in your existing project

This package assumes you have already completed Steps 6–9, including the Step 9 project tables. It contains no `.env` file, credentials, or generated Prisma client files.

## 1. Put this folder inside the project root

After extracting the zip, move the `Avenra-Step-10` folder into:

```text
C:\Users\Fatima\Documents\agency-website\Avenra-Step-10
```

Open a new PowerShell terminal inside `C:\Users\Fatima\Documents\agency-website` and run:

```powershell
Copy-Item ".\Avenra-Step-10\prisma\schema.prisma" ".\prisma\schema.prisma" -Force
Copy-Item ".\Avenra-Step-10\app\globals.step10.css" ".\app\globals.step10.css" -Force
Copy-Item ".\Avenra-Step-10\app\page.tsx" ".\app\page.tsx" -Force
Copy-Item ".\Avenra-Step-10\app\blog\page.tsx" ".\app\blog\page.tsx" -Force
Copy-Item -Recurse -Force ".\Avenra-Step-10\app\blog\[slug]" ".\app\blog\"
Copy-Item -Recurse -Force ".\Avenra-Step-10\app\api\admin\posts" ".\app\api\admin\"
Copy-Item -Recurse -Force ".\Avenra-Step-10\app\(dashboard)\dashboard\insights" ".\app\(dashboard)\dashboard\"
Copy-Item -Recurse -Force ".\Avenra-Step-10\components\blog" ".\components\"
Copy-Item -Recurse -Force ".\Avenra-Step-10\components\dashboard\*" ".\components\dashboard\"
Copy-Item ".\Avenra-Step-10\components\sections\HomeInsights.tsx" ".\components\sections\HomeInsights.tsx" -Force
Copy-Item ".\Avenra-Step-10\lib\posts.ts" ".\lib\posts.ts" -Force
Copy-Item ".\Avenra-Step-10\lib\validations\post.ts" ".\lib\validations\post.ts" -Force
Copy-Item ".\Avenra-Step-10\types\post.ts" ".\types\post.ts" -Force
```

`DashboardSidebar.tsx` is intentionally replaced. It preserves **Project leads** and **Projects**, and adds **Content studio**.

## 2. Import the Step 10 stylesheet

Open `app/globals.css`. Keep your existing imports and add this line directly after the Step 9 import:

```css
@import "./globals.step10.css";
```

The beginning of `app/globals.css` should now be:

```css
@import "tailwindcss";
@import "./globals.step9.css";
@import "./globals.step10.css";

:root {
```

If you did not create `globals.step9.css` because you skipped Step 9, place the Step 10 import directly below `@import "tailwindcss";` instead.

## 3. Create the database table

Stop the dev server with `Ctrl + C`, then run:

```powershell
npx prisma generate
npx prisma migrate dev --name add_cms_posts
npm run lint
npm run dev
```

If Prisma asks whether it can create the `add_cms_posts` migration, type `y` and press Enter.

## 4. Verify it

1. Sign in with the Clerk account configured in `ADMIN_USER_IDS`.
2. Visit `http://localhost:3000/dashboard/insights`.
3. Select **New article**, write at least 120 characters of content, and save it as a draft.
4. Change its status to **Published**. It will appear on `http://localhost:3000/blog` and in the home-page Insights section.
5. Open the public article, then test category filters on `/blog`.
6. Run `npx prisma studio`; a `Post` table should appear.

## Content formatting supported

The editor safely renders these text patterns on the public article page:

```text
Normal paragraph text.

## Section heading

> A useful quotation.

- First list item
- Second list item
```

Do not paste raw HTML into the editor. It is intentionally displayed as text for security.
