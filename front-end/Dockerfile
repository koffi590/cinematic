FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev || npm install

RUN npm install typescript

COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production


COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./

RUN npm ci --omit=dev || npm install --production

EXPOSE 3000
CMD ["npx", "next", "start", "-p", "3000"]