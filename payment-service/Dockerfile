FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

RUN addgroup -S nodejs && adduser -S nodejs -G nodejs

USER nodejs

EXPOSE 5000

CMD ["node", "index.js"]
