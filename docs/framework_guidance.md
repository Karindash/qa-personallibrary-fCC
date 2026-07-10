# Personal Library

This is the boilerplate for the Personal Library project. Instructions for building your project can be found at https://www.freecodecamp.org/learn/quality-assurance/quality-assurance-projects/personal-library

# It's no longer fCC's boiler plate

I modified it into something cleaner, maintainable, upgradable. 

## Maintainability in clean code aspect
### Project Structure
server/src/
├── features/
│   ├── auth/
│   │   ├── auth.routes.js
│   │   ├── auth.controller.js
│   │   ├── auth.service.js
│   │   └── auth.model.js
│   ├── posts/
│   │   ├── posts.routes.js
│   │   ├── posts.controller.js
│   │   ├── posts.service.js
│   │   └── posts.model.js
│   └── users/
│       └── ...
├── middleware/
├── config/
└── server.js

client/src/
├── features/
│   ├── auth/
│   │   ├── LoginForm.jsx
│   │   ├── useAuth.js
│   │   └── authSlice.js
│   ├── posts/
│   │   ├── PostList.jsx
│   │   ├── PostCard.jsx
│   │   └── postsApi.js

## Documentation guide
    1. Specification
        a) Business process requirement
            It starts by feature definition, as for describing bigger picture we need to draw business process diagram (involving users, resources, and services)
        b) Database design
        c) Feature scope (technical description by business process requirement & database design) and expectation description
        ===
        END OF BACKEND SCOPE
        &
        BEGIN FRONT END SCOPE
        ===
        d) Layout & compatibility (resource & process base > Market stack R&D)
        e) User requirement mapping (User R&D)
        f) Testing scenario
        ===
        RE-LOOP FOR SECURITY & TESTING REQUIREMENT
        ===
    2. Technical Report Documentation (on progressing to finish - map those above below)
    3. Before, On going, After reports should be complete and maintainable