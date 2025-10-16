# single-stage example (как у тебя в рабочем проекте)
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci                # <- устанавливает devDependencies, включая vite
COPY . .
RUN npm run build
ENV NODE_ENV=production
EXPOSE 5000
CMD ["npm", "start"]
