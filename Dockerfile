FROM node:20-alpine
WORKDIR /app
COPY --chown=node:node package.json LICENSE server.json glama.json ./
COPY --chown=node:node bin/ ./bin/
RUN chmod +x /app/bin/apex-mcp.mjs
USER node
ENV NODE_ENV=production
ENV APEX_API_BASE=https://apexmarketpros.com
ENTRYPOINT ["node", "/app/bin/apex-mcp.mjs"]
