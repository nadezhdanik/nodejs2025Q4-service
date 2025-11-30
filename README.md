# Home Library Service

A NestJS-based music library backend supporting users, tracks, albums, artists, and favorites.

## Prerequisites

- Git - [Download & Install Git](https://git-scm.com/downloads).
- Node.js - [Download & Install Node.js](https://nodejs.org/en/download/) and the npm package manager.

## Downloading

```
git clone <repository URL>
cd <repository-folder>

```

## Installing NPM modules

```
npm install
```

## Environment Variables

Create a .env file in the root directory to configure the app. Example:

```
PORT=4000

```

- PORT — the port where the application will run (default is 4000)

## Running application

```
npm start
```

After starting the app on port (4000 as default) you can open
in your browser OpenAPI documentation by typing http://localhost:4000/doc/.
For more information about OpenAPI/Swagger please visit https://swagger.io/.

## Testing

After application running open new terminal and enter:

To run all tests without authorization

```
npm run test
```

To run only one of all test suites

```
npm run test -- <path to suite>
```

To run all test with authorization

```
npm run test:auth
```

To run only specific test suite with authorization

```
npm run test:auth -- <path to suite>
```

### Auto-fix and format

```
npm run lint
```

```
npm run format
```

### Debugging in VSCode

Press <kbd>F5</kbd> to debug.

For more information, visit: https://code.visualstudio.com/docs/editor/debugging

### Notes

- All IDs are UUID v4.

- Passwords are never returned in responses.

- Favorites endpoints return full entity objects, not just IDs.

- OpenAPI docs are available at /doc.
