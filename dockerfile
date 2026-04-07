#build the frontend [dist folder]
#copy the dist folder to the backend's public folder
FROM node:20-alpine AS frontend-builder
COPY ./frontend /app
# copy contents of frontend to /app folder
WORKDIR /app
#  all cmds will be run in the /app folder
RUN npm install
RUN npm run build
#  to create the dist folder in the /app folder
# Build the backend
FROM node:20-alpine 
COPY ./backend /app
WORKDIR /app
RUN npm install
#  to create the node_modules folder in the /app folder
COPY --from=frontend-builder /app/dist /app/public
#  copy the dist folder from the frontend-builder stage to the public folder in the backend 
#  to serve the frontend files from the backend server
CMD ["node", "server.js"]