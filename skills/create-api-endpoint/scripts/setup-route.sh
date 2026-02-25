#!/bin/bash
# Exemplo simples
NAME=$1
mkdir -p src/controllers/$NAME
touch src/controllers/$NAME/controller.js
echo "Pasta para $NAME criada."
