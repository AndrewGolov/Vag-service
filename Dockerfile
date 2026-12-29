FROM node:26.15.0

WORKDIR /app

COPY . .
COPY . . 

WORKDIR /app/Frontend
RUN npm ci
RUN npm run build

WORKDIR /app/Backend
RUN npm ci --omit=dev

EXPOSE 7667

CMD ["node", "app.js"]