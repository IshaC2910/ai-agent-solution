FROM node:18
WORKDIR /app
COPY src/package.json ./
RUN npm install --silent
COPY src ./src
CMD ["node","src/index.js"]
