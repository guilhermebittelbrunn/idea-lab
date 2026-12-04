#!/usr/bin/env bash
# Prepara o MiroFish-Offline: baixa o fork numa versão fixa, cria o .env e baixa os modelos no Ollama.
# Não sobe nada; depois rode o docker compose (o comando aparece no fim).
set -euo pipefail
cd "$(dirname "$0")"

FORK_URL="https://github.com/nikmcfly/MiroFish-Offline.git"
FORK_COMMIT="313fe642853ff9fff05e3ecae2e439886c2d29f4"

if [ ! -d src/.git ]; then
    git clone --quiet "$FORK_URL" src
fi
if [ "$(git -C src rev-parse HEAD)" != "$FORK_COMMIT" ]; then
    git -C src fetch --quiet origin
    git -C src checkout --quiet "$FORK_COMMIT"
fi
echo "MiroFish-Offline em ${FORK_COMMIT:0:7}"

if [ ! -f .env ]; then
    cp .env.example .env
    echo "Criei tools/mirofish/.env a partir do .env.example; confira o LLM_MODEL_NAME."
fi

if ! command -v ollama >/dev/null 2>&1; then
    echo "Ollama não encontrado. Instale em https://ollama.com/download e rode este script de novo."
    exit 1
fi

read_env() {
    grep -E "^$1=" .env | tail -n 1 | cut -d= -f2-
}
ollama pull "$(read_env LLM_MODEL_NAME)"
ollama pull "$(read_env EMBEDDING_MODEL)"

echo
echo "Pronto. Suba com:"
echo "  docker compose -f tools/mirofish/docker-compose.yml up -d --build"
