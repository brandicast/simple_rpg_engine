FROM node:20-alpine AS dev

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 5173 5180 5181 5182 5183

ENV RUN_MODE=both

ENTRYPOINT ["docker-entrypoint.sh"]

FROM dev AS builder

ARG VITE_BASE=/rpg/
ARG GAME_PACK=""

RUN VITE_BASE="$VITE_BASE" GAME_PACK="$GAME_PACK" npm run build

FROM nginx:1.27-alpine AS prod

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
