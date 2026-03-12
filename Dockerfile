FROM node:14-alpine3.14 as build

WORKDIR /app

COPY . .

RUN cp .env.production .env && yarn && yarn generate

# Stage 2: Serve
FROM nginx:stable-alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY --from=build /app/nginx/conf.d/default.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]