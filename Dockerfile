# Dockerfile
FROM node:13-alpine

# create destination directory
RUN mkdir -p /codes/nuxt-app
WORKDIR /codes

# update and install dependency
RUN apk update && apk upgrade
RUN apk add git

# install packages
COPY package*.json ./
RUN yarn install

# copy project to directory
COPY ./ .
RUN yarn build

EXPOSE 80
ENV NUXT_PORT=80

CMD [ "yarn", "start" ]
