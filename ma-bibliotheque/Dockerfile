FROM node:22-alpine

WORKDIR /app

# On copie d'abord package*.json : le cache Docker évite de réinstaller
# les dépendances tant qu'elles ne changent pas.
COPY package*.json ./
RUN npm ci

COPY . .

EXPOSE 5173

# --host : rend le serveur accessible depuis l'extérieur du conteneur
CMD ["npm", "run", "dev", "--", "--host"]
