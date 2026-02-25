# Products catalogue front-end application for dZENcode during the selection stage

# Server

# Local installation

# Important notes

- The project is not finished yet as I left the selection stage. Only products page is available

- I have encountered strange problem with styles not beign hot reloaded in the latest version of Next JS, I saw a [suggestion](https://github.com/tailwindlabs/tailwindcss/discussions/18180#discussioncomment-15539838) to switch back to webpack, after the change everything worked:
    ```json
    "scripts": {
        "dev": "next dev --webpack",
        "build": "next build --webpack",
        "start": "next start --webpack",
        "lint": "eslint"
    },
    ```
- During the development it highly encouraged to use mobile-first approach. In order to save time I was focused on a desktop version.  

# Application details

First, I've create a remote repository, then initialized a new Next JS project (Page Router):
```bash
$ npx create-next-app@latest && cd dzencode-testtask-products-catalogue
```
Then pushed the initialized project on a remote repo:
```bash
$ git remote add [name] [repoUrl]
$ git add .
$ git commit -m '[INIT] - project initialization'
$ git push origin main
```
Installed localization framework:
```bash
$ npm install next-intl
```
Setup RTK
```bash
$ npm install @reduxjs/toolkit react-redux
```
Using RTK inside Next JS is kinda tricky. Global state should be initialized on a server side and then populated again on a client side. I used the [official documentation](https://redux-toolkit.js.org/usage/nextjs) in order to make it work in the most optimal way. Another simplier solution I see is using [Zustand](https://zustand.docs.pmnd.rs/guides/nextjs) for state management. 
 
For localizaton installation I used [this guide](https://i18nexus.com/tutorials/nextjs/next-intl) 
 
Installed free [icons library](https://www.npmjs.com/package/react-icons)
