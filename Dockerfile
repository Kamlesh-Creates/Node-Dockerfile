FROM node:18

WORKDIR /app       
COPY . /app
RUN npm install express
EXPOSE 5000
ENTRYPOINT [ "node", "server.js" ]         