FROM node:22-alpine
WORKDIR /app
RUN apk add --no-cache bash
COPY tracker.js .
COPY summarize.sh .
COPY data/ ./data/
RUN chmod +x summarize.sh
ENTRYPOINT ["node", "tracker.js"]
