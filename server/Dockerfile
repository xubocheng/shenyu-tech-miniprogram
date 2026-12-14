FROM node:22-alpine
WORKDIR /app
COPY data ./data
COPY assets ./assets
COPY server ./server
WORKDIR /app/server
EXPOSE 3000
ENV PORT=3000
ENV HOST=0.0.0.0
CMD ["node", "index.js"]
